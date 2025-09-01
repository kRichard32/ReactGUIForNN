import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export function ClassificiationText({classification}){
    // this.state = {
    //     show: false
    // };
    // console.log(selectedId == null)
    if (classification != null){
        return (
            <>
            {classification}
            </>
        )
    } else {
        return null;
    }
}

export function ClassifyButton({selectedId, setClassification}){
    // this.state = {
    //     show: false
    // };
    // console.log(selectedId == null)
    if (selectedId != null){
        return (
            <>
                <button style={{display: "flex", flex_direction: "row"}}
                        className="logo" onClick={() => classifyFile(selectedId, setClassification)}>
                    <h1 className="fg vert_center">
                        Classify
                    </h1>
                </button>
            </>
        )
    } else {
        return null;
    }
}
const classifyFile = async (selectedId, setClassification) => {
    const response = await fetch('http://localhost:8080/classify', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            id: selectedId,
        })
    })
    const data = await response.json();
    setClassification(data['id'])
    console.log(data['id'])
    return data['id']
}
export function UploadButton({setSelectedFile}) {
    // const onFileChange = (event) => {
    //     setSelectedFile(event.target.files[0]);
    // https://codesandbox.io/p/sandbox/z67yyo0wj3?file=%2Findex.js%3A29%2C9
    // };
    return (
        <>
            <label htmlFor="file-upload" style={{display: "flex", flex_direction: "row"}}
                   className="custom_label label_logo" >
                <div className="fg vert_center">
                    <img src={reactLogo} className={"fg fit_widths"} alt={"my_logo"}/>
                </div>
                <h1 className="fg vert_center">
                    Upload
                </h1>
                <div className="fg vert_center">
                    <img src={reactLogo} className={"fg fit_widths"} alt={"my_logo"}/>
                </div>
            </label>
            <input id="file-upload" type="file" onChange={setSelectedFile} style={{display: "none"}}/>
        </>
    )
}
export function SubmitButton({selectedFile, setSelectedId}) {
    const [count, setCount] = useState(0)

    return (
        <>
            <button style={{display: "flex", flex_direction: "row"}}
                    className="logo" onClick={() => postFile(selectedFile, setSelectedId)}>
                <h1 className="fg vert_center">
                    Submit {count}
                </h1>
            </button>
        </>
    )
}
const postFile = async (selectedFile, setSelectedId) => {
    const formData = new FormData();
    formData.append(
        "files",
        selectedFile,
        selectedFile.name
    );
    // console.log(selectedFile)
    // console.log(formData.get("myFile"))
    const response = await fetch('http://localhost:8080/addFile',
        {method: "POST",
            body: formData});
    const data = await response.json();
    setSelectedId(data['Success'])
    console.log(data['Success'])
    return data['Success']
}

// async function post_message(id) {
//     const response  = await fetch('http://localhost:8080/create',
//         {method: "POST",
//         headers:{
//             "Accept": "application/json",
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify(({
//             id:id
//         }))});
//     const data = await response.json();
//     return data.id
// }
export default {SubmitButton}
