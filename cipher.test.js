const { Cipher } = require('./main.js');

describe('Cipher Tests', () => {
    let cipher;
    
    beforeEach(() => {
        cipher = new Cipher();
    });

    describe('Basic functionality', () => {
        test('should create a new Cipher instance', () => {
            expect(cipher).toBeInstanceOf(Cipher);
            expect(cipher.messages).toEqual([]);
        });

        test('should add messages', () => {
            cipher.addMessage("hello");
            cipher.addMessage("world");
            expect(cipher.messages).toEqual(["hello", "world"]);
        });

        test('should encode messages with Caesar cipher', () => {
            cipher.addMessage("abc");
            cipher.encodeAll(3);
            expect(cipher.messages).toEqual(["def"]);
        });

        test('should decode messages with Caesar cipher', () => {
            cipher.addMessage("def");
            cipher.decodeAll(3);
            expect(cipher.messages).toEqual(["abc"]);
        });
    });

    describe('Edge cases', () => {
        test('should handle empty messages', () => {
            cipher.addMessage("");
            cipher.encodeAll(3);
            expect(cipher.messages).toEqual([""]);
        });

        test('should preserve non-alphabetic characters', () => {
            cipher.addMessage("hello world! 123");
            cipher.encodeAll(3);
            expect(cipher.messages).toEqual(["khoor zruog! 123"]);
        });

        test('should handle zero key', () => {
            cipher.addMessage("hello");
            cipher.encodeAll(0);
            expect(cipher.messages).toEqual(["hello"]);
        });
    });

    describe('Encoding and decoding', () => {
        test('should encode and decode back to original', () => {
            const original = "hello world";
            cipher.addMessage(original);
            cipher.encodeAll(5);
            cipher.decodeAll(5);
            expect(cipher.messages).toEqual([original]);
        });

        test('should handle wrap-around at alphabet boundaries', () => {
            cipher.addMessage("xyz");
            cipher.encodeAll(3);
            expect(cipher.messages).toEqual(["abc"]);
        });
    });
});
