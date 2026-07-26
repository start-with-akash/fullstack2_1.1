// components/PostComposer.jsx
import React, { useState } from 'react';
import { validateContent, getPlatformConfig } from '../utils/validation';
// import './PostComposer.css';

const PostComposer = () => {
  const [platform, setPlatform] = useState('twitter');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [charCount, setCharCount] = useState(0);

  const platformConfig = getPlatformConfig(platform);
  const maxLength = platformConfig.maxLength;

  const handleContentChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    setCharCount(newContent.length);
    
    const validation = validateContent(newContent, platform);
    setError(validation.error);
  };

  const handlePlatformChange = (e) => {
    const newPlatform = e.target.value;
    setPlatform(newPlatform);
    const validation = validateContent(content, newPlatform);
    setError(validation.error);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Post content cannot be empty');
      return;
    }

    const validation = validateContent(content, platform);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    alert(`✅ Post published on ${platformConfig.label}!\n\n${content}`);
    setContent('');
    setCharCount(0);
    setError('');
  };

  const getCharacterColor = () => {
    const ratio = charCount / maxLength;
    if (ratio > 0.9) return 'danger';
    if (ratio > 0.7) return 'warning';
    return 'success';
  };

  return (
    <div className="post-composer">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="platform">Select Platform</label>
          <select
            id="platform"
            value={platform}
            onChange={handlePlatformChange}
            className="platform-select"
          >
            <option value="twitter">Twitter</option>
            <option value="linkedin">LinkedIn</option>
            <option value="instagram">Instagram</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="content">Post Content</label>
          <textarea
            id="content"
            value={content}
            onChange={handleContentChange}
            placeholder={`Write your post for ${platformConfig.label} (max ${maxLength} characters)...`}
            className="content-textarea"
            rows="6"
          />
          <div className="character-counter">
            <span className={`counter ${getCharacterColor()}`}>
              {charCount} / {maxLength} characters
            </span>
          </div>
          {error && <div className="error-message">{error}</div>}
        </div>

        <button 
          type="submit" 
          disabled={!content.trim() || !!error}
          className="btn-primary"
        >
          Publish Post
        </button>
      </form>

      {content && !error && (
        <div className="preview">
          <h3>Preview</h3>
          <div className="preview-content">
            <span className="platform-badge">{platformConfig.label}</span>
            <p>{content}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostComposer;