import { useState } from "react"
import axios from "axios"

function App() {

const [file,setFile] = useState<File | null>(null)

const uploadFile = async () => {

if(!file) return

const formData = new FormData()
formData.append("file",file)

await axios.post("http://localhost:5000/upload",formData)

alert("File uploaded")

}

return (

<div style={{padding:"40px"}}>

<h1>Enterprise File Manager</h1>

<input 
type="file"
onChange={(e)=>{
if(e.target.files){
setFile(e.target.files[0])
}
}}
/>

<br/><br/>

<button onClick={uploadFile}>
Upload File
</button>

</div>

)

}

export default App