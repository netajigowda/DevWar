import aiService from '../services/aiService.js'
import { sendError, sendSuccess } from '../utils/response.js'

const getAssistance = async (req, res, next) => {
  try {
    const { challenge, code, language, intent } = req.body
    const insights = await aiService.getAIAssistance({ challenge, code, language, intent })
    return sendSuccess(res, 200, { insights })
  } catch (error) {
    return sendError(next, error)
  }
}

export default {
  getAssistance,
}
