import React, { useEffect, useRef, useState } from 'react'
import "../styles/CreatePost.css"
import { collection, addDoc } from 'firebase/firestore'
import { auth, db } from "../firebase"
import { useNavigate } from 'react-router-dom'

const CreatePost = ({ isAuth }) => {
    // const [title, setTitle] = useState("");
    // const [postText, setPostText] = useState("")
    const titleRef = useRef(null) //不要なレンダリングを防ぐためuseRefを実装。
    const textRef = useRef(null) // このくらいの規模感ならいらないと思うけど
    const navigate = useNavigate()

    const createPost = async () => {
        const title = titleRef.current.value.trim();
        const text = textRef.current.value.trim();
        await addDoc(collection(db, "posts"), {
            title,
            text,
            auther: {
                username: auth.currentUser.displayName,
                id: auth.currentUser.uid
            }
        });
        navigate("/")
    };

    useEffect(() => {
        if (!isAuth) {
            navigate("/login")
        };
    }, [])

    return (
        <div className='createPostPage'>
            <div className='postContainer'>
                <h1>記事を投稿する</h1>
                <div className='inputPost'>
                    <div>タイトル</div>
                    <input ref={titleRef} type="text" placeholder='タイトル...' />
                </div>
                <div className='inputPost'>
                    <div>投稿</div>
                    <textarea ref={textRef} placeholder='内容...' />
                </div>
                <button onClick={createPost} className='postButton'>投稿</button>
            </div>
        </div>
    )
}

export default CreatePost