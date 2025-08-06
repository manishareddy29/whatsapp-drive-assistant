function generatePrompt(fileName, content) {
  return `Summarise the following document (${fileName}) in bullet points:\n\n${content}`;
}

module.exports = { generatePrompt };
