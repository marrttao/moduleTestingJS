const alphabet = 'abcdefghijklmnopqrstuvwxyz';

class Cipher {
    constructor() {
        this.messages = [];
    }

    addMessage(msg) {
        this.messages.push(msg);
    }

    encodeAll(key) {
        this.messages = this.messages.map(msg => {
            let result = '';
            for (let i = 0; i < msg.length; i++) {
                let char = msg[i].toLowerCase(); 
                let index = alphabet.indexOf(char);

                if (index !== -1) {
                    let newIndex = (index + key) % alphabet.length;
                    result += alphabet[newIndex];
                } else {
                    result += msg[i];
                }
            }
            return result;
        });
    }

    decodeAll(key) {
        this.messages = this.messages.map(msg => {
            let result = '';
            for (let i = 0; i < msg.length; i++) {
                let char = msg[i].toLowerCase(); 
                let index = alphabet.indexOf(char);

                if (index !== -1) {
                    let newIndex = (index - key + alphabet.length) % alphabet.length;
                    result += alphabet[newIndex];
                } else {
                    result += msg[i];
                }
            }
            return result;
        });
    }
}

const cipher = new Cipher();
cipher.addMessage("hello world!");
cipher.addMessage("abc xyz");

cipher.encodeAll(3);
console.log(cipher.messages);

cipher.decodeAll(3);
console.log(cipher.messages);
