class InputPrompt {
	constructor({prompt} = {}){
		this.prompt = typeof prompt === 'string' ? prompt.trim() : ''
	}
}

module.exports = InputPrompt
