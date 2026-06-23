const inputPrompt = require("../models/input-prompt")
const openai = require("../config/openai")

module.exports = {
	async sendText(req, res){

		const inputModel = new inputPrompt(req.body)

		if (!inputModel.prompt) {
			return res.status(400).json({
				success: false,
				error: 'O campo prompt e obrigatorio.'
			})
		}

		try {
			const openaiAPI = openai.configuration()
			const response = await openaiAPI.createCompletion(
				openai.textCompletion(inputModel)
			)

			return res.status(200).json({
				success: true,
				data: response.data.choices[0].text.trim()
			})

		} catch (error) {

			return res.status(error.response?.status || 500).json({
				success: false,
				error: error.response
				? error.response.data
				: error.message || 'Houve um problema no servidor.'
			})

		}
	}

}
