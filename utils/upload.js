import axios from "axios";
import { createReadStream } from "fs";
import { v4 } from "uuid";
/* export const handleFileUplaod = async(files)=>{
    files.forEach(file => {
        const fileStream = fs.createReadStream(file.path);
        const fileName = `${uuid.v4()}-${file.originalname}`;
        const response = axios.put(
            `https://storage.bunnycdn.com/taxibill/${fileName}`,
            fileStream,
            { Headers:{
                    AccessKey:"ec517da8-ca55-4953-8c91d66fb020-f239-4cb8"
                }
            }
        )
        if(response.data){
            return `https://taxibill.b-cdn.net/${fileName}`
        }else{
            return false;
        }
    });
} */

export async function handleFileUpload(files) {  
  const fileArray = Object.values(files).map((fileArr) => fileArr[0]);  
  const uploadPromises = fileArray.map(async (file) => {    
    if (!file || !file.path ) {
      console.error("File path is undefined for the uploaded file.");
      return false;
    }   
    const fileStream = createReadStream(file.path );
    const fileName = `${v4()}-${file.originalname }`;
    try {
      const response = await axios.put(
        `https://storage.bunnycdn.com/hyperextra/${fileName}`,
        fileStream,
        {
          headers: {
            AccessKey: process.env.BUNNY_PASSWORD,
          },
        }
      );
      if (response.data) {
        return {
          file,
          value: `https://hyperextra.b-cdn.net/${fileName}`,
        };
      } else {
        return false;
      }
    } catch (error) {      
      console.error(
        `Failed to upload file ${files[file][0].originalname}:`,
        error
      );
      return false;
    }
  });
  return Promise.all(uploadPromises);
}
