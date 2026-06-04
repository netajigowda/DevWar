import { apiClient } from './api.js'

const getAIInsights = async ({ challenge, language, code, intent = 'all' }) => {
  const response = await apiClient('/ai/assist', {
    method: 'POST',
    body: JSON.stringify({ challenge, language, code, intent }),
  })

  return response.data?.insights ?? {
    hint: '',
    explanation: '',
    optimization: '',
    feedback: '',
  }
}

export default {
  getAIInsights,
}
