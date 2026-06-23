const { Configuration, OpenAIApi } = require('openai')
require("dotenv").config()

module.exports = class openai{

	static configuration(){
		if (!process.env.OPEN_AI_KEY) {
			throw new Error('OPEN_AI_KEY nao foi configurada no ambiente.')
		}

		const configuration = new Configuration({
			apiKey: process.env.OPEN_AI_KEY,
		})

		return new OpenAIApi(configuration)
	}

	static textCompletion ({prompt}) {
    return 	{
			model: process.env.OPENAI_MODEL || "text-davinci-003",
			prompt:`${prompt}`,
			temperature: Number(process.env.OPENAI_TEMPERATURE || 0.2),
			max_tokens: Number(process.env.OPENAI_MAX_TOKENS || 1000),
			top_p:1,
			frequency_penalty: 0.5,
			presence_penalty: 0
		}
  }
}
