import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Drafts() {
    const [drafts, setDrafts] = useState([]);

    useEffect(() => {
        const savedDrafts = JSON.parse(localStorage.getItem("drafts") || "[]");
        setDrafts(savedDrafts);
    }, []);

    const handleDeleteDraft = (index) => {
        const updatedDrafts = [...drafts];
        updatedDrafts.splice(index, 1);
        localStorage.setItem("drafts", JSON.stringify(updatedDrafts));
        setDrafts(updatedDrafts);
    };

    return (
        <div className="container drafts-container">
           <h1 className="gradient-heading">Saved Drafts</h1>
            {drafts.length === 0 ? (
                <p className="text-center">No drafts saved yet.</p>
            ) : (
                <div className="row">
                    {drafts.map((draft, i) => (
                        <div key={i} className="col-md-6 col-lg-4 mb-4">
                            <div className="card draft-card h-100 shadow-sm">
                                {draft.imageUrl && <img src={draft.imageUrl} className="card-img-top"
                                style={{height:"300px",objectFit:"cover"}} alt="Draft" />}
                                <div className="card-body">
                                    <h5 className="card-title">{draft.title}</h5>
                                    <p className="card-text"><strong>Caption:</strong> {draft.caption}</p>
                                    <p className="card-text"><strong>Hashtags:</strong> {(draft.hashtags || []).join(" ")}</p>
                                    <button 
                                        className="btn delete-btn w-100"
                                        onClick={() => handleDeleteDraft(i)}
                                    >
                                        Delete Draft
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
