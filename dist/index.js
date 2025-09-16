const main = document.querySelector('main')
renderForm()

/**
 * Renders the form for the user to enter text to translate and the language they would like to translate it to and adds an * event listener for submitting the form.
 */
function renderForm(){
    main.innerHTML = `
    <form id="translation-form" class="translation-grid">
        <label for="input-txt" class="first-title justify-self-center">
            <h2>Text to translate 👇</h2>
        </label>
        <textarea 
            class="translation-input text-box"
            placeholder="How are you?"
            id="input-txt"
            name="input-txt"
            required
        ></textarea>


        <h2 class="second-title justify-self-center">Select language 👇</h2>
        <div class="language-options-container display-flex language-output">
            <div class="display-flex center-align-items">
                <input type="radio" name="language" value="French" id="french" required>
                <label for="french" class="display-flex center-align-items">
                    <p class="language-txt">French</p>
                    <img class="flag" src="./assets/fr-flag.png" alt="France's flag.">
                </label>
            </div>

            <div class="display-flex center-align">
                <input type="radio" name="language" value="Spanish" id="spanish" required>
                <label for="spanish" class="display-flex center-align-items">
                    <p class="language-txt">Spanish</p>
                    <img class="flag" src="./assets/sp-flag.png" alt="Spain's flag.">
                </label>
            </div>

            <div class="display-flex center-align-items">
                <input type="radio" name="language" value="Japanese" id="japanese" required>
                <label for="japanese" class="display-flex center-align-items">
                    <p class="language-txt">Japanese</p>
                    <img class="flag" src="./assets/jpn-flag.png" alt="Japan's flag.">
                </label>
            </div>
        </div>


        <button class="btn" type="submit">Translate</button>
    </form>
    `


    const translationForm = document.getElementById('translation-form')
    translationForm.addEventListener('submit', translationFormSubmitted)

    /**
     * Gets the data from the translation form, translates the text the user inputted into the form, and renders the output.
     * @param {Event} e 
     */
    async function translationFormSubmitted(e){
        e.preventDefault()
        const translationFormData = new FormData(translationForm)
        const inputText = translationFormData.get('input-txt')
        const language = translationFormData.get('language')
        translationForm.clear
        renderLoadingContainerWContents()
        const outputText = await getTranslation(inputText, language)
        renderOutput(inputText, outputText)
    }

    /**
     * Renders a loading screen in the main section.
     */
    function renderLoadingContainerWContents(){
        main.innerHTML = `
        <div class="loading-container display-flex">
            <img class="loading-img" src="./assets/blocks-shuffle-4.svg">
            <p>Translating Text...</p>
        </div>`
    }

    /**
     * Gets the translated text.
     * 
     * @param {String} translateText The text in English to translate to another language.
     * @param {String} languageToTranslateText The language to translate the text to.
     * @returns {String} The translated text or error message.
     */
    async function getTranslation(translateText, languageToTranslateText){
        try{
            const response = await fetch(`
                /.netlify/functions/script?translateText=${translateText}&languageToTranslateText=${languageToTranslateText}`)
            if(!response.ok){
                throw new Error('An error occured when translating the text. Click start over and try again.')
            }
            const data = await response.json()
            return data.output_text
        }
        catch(error){
            return(error.message)
        }
    }

    /**
     * Renders the text in English and in the translated language. Also, a button gets rendered to the page and an event
     * listener is added. Everything gets rendered in the main section.
     * 
     * @param {String} inputText The text in English that was translated.
     * @param {String} outputText The translated text.
     */
    function renderOutput(inputText, outputText){
        main.innerHTML = `
        <div class="translation-grid">
            <h2 class="first-title justify-self-center">Original text 👇</h2>
            <p class="translation-input text-box">${inputText}</p>

            <h2 class="second-title justify-self-center">Your translation 👇</h2>
            <p class="language-output text-box">${outputText}</p>

            <button class="btn" id="start-over-btn">Start Over</button>
        </div>
        `
        document.getElementById('start-over-btn').addEventListener('click', renderForm)
    }
}
