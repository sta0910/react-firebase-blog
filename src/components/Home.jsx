import React, { useEffect, useState } from 'react'
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore'
import { auth, db } from "../firebase"
import "../styles/Home.css"


const Home = () => {
    const [postList, setPostList] = useState([])

    useEffect(() => {
        const getPosts = async () => {
            const data = await getDocs(collection(db, "posts"))
            // console.log(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })))
            setPostList(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })))
        };
        getPosts();
    }, [])

    const handleDelete = async (id) => {
        await deleteDoc(doc(db, "posts", id))
        window.location.href = "/"
    }

    return (
        <div className='homePage'>
            {postList.map((post) => {
                return (
                    <div key={post.id} className='postContents'>
                        <div className='postHeader'>
                            <h1>{post.title}</h1>
                        </div>
                        <div className='postTextContainer'>
                            {post.text}
                        </div>
                        <div className="nameAndDeleteButton">
                            <h3>{post.auther.username}</h3>
                            {post.auther.id === auth.currentUser.uid && (
                                <button onClick={() => handleDelete(post.id)}>削除</button>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Home