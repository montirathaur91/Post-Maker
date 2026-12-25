const ImageKit = require("@imagekit/nodejs")


const imageKit  = new ImageKit({
privateKey : "private_+EI+XYCh/HaJiuXNFjx/D1Kn5W4="
})

async function uploadFile(buffer){
    const result = await imageKit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    })
    return result;
}

module.exports = uploadFile