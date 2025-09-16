import OpenAI from 'openai'
import { configDotenv } from 'dotenv'

configDotenv('/.env')

export async function handler(event){
    try{
        const {translateText, languageToTranslateText} = event.queryStringParameters
        const openai = new OpenAI()
        const textTranslationObj = await openai.responses.create({
            model: "gpt-5-nano",
            instructions: `Given text in English, translate the text to ${languageToTranslateText}. If the text is not in English, say, "Sorry, the text has to be in English."`,
            input: translateText
        })
        return {
            statusCode: 200,
            body: JSON.stringify(textTranslationObj)
        }
    }
    catch (error){
        return {
            statusCode: 422,
            body: JSON.stringify({
                content: error.toString()
            })
        }
    }
}