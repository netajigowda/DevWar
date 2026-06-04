import config from '../config/index.js'

const buildExamplesText = (examples = []) => {
  return examples
    .map((example, idx) => `Example ${idx + 1}:
Input: ${example.input}
Expected Output: ${example.output}
Explanation: ${example.explanation || 'N/A'}`)
    .join('\n\n')
}

const buildIntentDescription = (intent) => {
  switch (intent) {
    case 'hint':
      return 'Provide concise, step-by-step coding hints and strategy tips without revealing the full solution.'
    case 'explanation':
      return 'Explain the problem clearly, highlight the constraints, and walk through the core logic needed to solve it.'
    case 'optimization':
      return 'Analyze the current approach and suggest performance, correctness, and code-style improvements.'
    case 'feedback':
      return 'Offer adaptive learning feedback, focusing on strengths, weaknesses, and the next practice step for the user.'
    default:
      return 'Provide a complete AI coaching response with hints, explanation, optimization suggestions, and learning feedback.'
  }
}

const buildSystemMessage = () => {
  return `You are DevBattle's AI mentor. Your job is to help users solve competitive coding challenges with clear, constructive guidance. Do not provide full solutions unless asked explicitly. Format your final response strictly as valid JSON with keys: hint, explanation, optimization, feedback.`
}

const buildUserMessage = ({ challenge, code, language, intent }) => {
  const examplesPayload = buildExamplesText(challenge.examples)
  return `User request: ${buildIntentDescription(intent)}

Challenge name: ${challenge.name}
Description: ${challenge.description}
Constraints: ${challenge.constraints.join('; ')}

Examples:
${examplesPayload}

User code language: ${language}
User code:
${code}

Instructions:
1. Return valid JSON only.
2. Populate keys: hint, explanation, optimization, feedback.
3. Keep hint concise. Keep explanation high-level. Keep optimization practical. Keep feedback adaptive and encouraging.`
}

const parseAIAssistantResponse = (rawText) => {
  const cleanText = rawText.trim()
  try {
    const parsed = JSON.parse(cleanText)
    return {
      hint: parsed.hint?.trim() || '',
      explanation: parsed.explanation?.trim() || '',
      optimization: parsed.optimization?.trim() || '',
      feedback: parsed.feedback?.trim() || ''
    }
  } catch (parseError) {
    const extractSection = (label) => {
      const regex = new RegExp(`${label}[:\n]+([\s\S]*?)(?=hint:|explanation:|optimization:|feedback:|$)`, 'i')
      const match = cleanText.match(regex)
      return match ? match[1].trim() : ''
    }

    return {
      hint: extractSection('hint') || '',
      explanation: extractSection('explanation') || '',
      optimization: extractSection('optimization') || '',
      feedback: extractSection('feedback') || ''
    }
  }
}

const requestOpenAI = async (payload) => {
  const url = `${config.OPENAI_API_URL.replace(/\/$/, '')}/chat/completions`
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.OPENAI_API_KEY}`,
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`OpenAI request failed: ${response.status} ${errorText}`)
  }

  const data = await response.json()
  const assistantMessage = data.choices?.[0]?.message?.content
  if (!assistantMessage) {
    throw new Error('OpenAI response missing assistant content')
  }

  return assistantMessage
}

const getAIAssistance = async ({ challenge, code, language, intent = 'all' }) => {
  if (!config.OPENAI_API_KEY) {
    throw new Error('OpenAI API key is not configured')
  }

  const payload = {
    model: config.OPENAI_MODEL,
    temperature: 0.35,
    max_tokens: 900,
    messages: [
      {
        role: 'system',
        content: buildSystemMessage(),
      },
      {
        role: 'user',
        content: buildUserMessage({ challenge, code, language, intent }),
      }
    ],
    top_p: 1,
    frequency_penalty: 0.2,
    presence_penalty: 0.1,
  }

  const assistantResponse = await requestOpenAI(payload)
  return parseAIAssistantResponse(assistantResponse)
}

export default {
  getAIAssistance,
}
