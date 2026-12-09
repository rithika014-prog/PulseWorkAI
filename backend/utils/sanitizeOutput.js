import sanitizeHtlm from "sanitize-html";

const sanitizeOutput = (text) => {
    
    return sanitizeHtlm(text, {
        allowedTags: [],
        allowedAttributes: {}
    }).trim();

};

export default sanitizeOutput;
