import React, { useState } from "react";
import axios from "axios";


export default function Generate() {
    const [topic, setTopic] = useState("");
    const [content, setContent] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!topic) return alert("Please enter a topic.");
        setLoading(true);
        setContent(null);
        setImageUrl(null);

        try {
            const contentRes = await axios.post("http://127.0.0.1:7000/generate", { topic });
            setContent(contentRes.data);

            const imageRes = await axios.post("http://127.0.0.1:7000/generate-image", { prompt: topic });
            setImageUrl(imageRes.data.image_url);
        } catch (err) {
            alert("Error: " + err.message);
        }

        setLoading(false);
    };

    const handleSaveDraft = () => {
        if (!content) return alert("Generate content first!");
        const draft = { ...content, imageUrl };
        const drafts = JSON.parse(localStorage.getItem("drafts") || "[]");
        drafts.push(draft);
        localStorage.setItem("drafts", JSON.stringify(drafts));
        alert("Draft saved successfully!");
    };

    return (
        <div className="generate-container container py-5">
            <h1 className="text-center mb-4">Generate Social Media Content</h1>
            <div className="d-flex justify-content-center mb-3">
                <input
                    type="text"
                    placeholder="Enter topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="form-control w-100 me-2"
                />
                <button
                    onClick={handleGenerate}
                    className="btn btn-gradient"
                >
                    {loading ? "Generating..." : "Generate"}
                </button>
            </div>

            {content && (
                <div className="card shadow mt-4 p-4 content-card mx-auto">
                    <h2 className="card-title">{content.title}</h2>
                    <p><strong>Caption:</strong> {content.caption}</p>
                    <p><strong>Hashtags:</strong> {content.hashtags ? content.hashtags.join(" ") : ""}</p>
                    {imageUrl && <img src={imageUrl} alt="Generated" className="img-fluid rounded mt-3" />}
                    <button
                        onClick={handleSaveDraft}
                        className="btn btn-success mt-3"
                    >
                        Save Draft
                    </button>
                </div>
            )}
        </div>
    );
}
