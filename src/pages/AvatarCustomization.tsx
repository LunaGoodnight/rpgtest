import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { avatarAPI } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { Avatar } from '../types';
import './AvatarCustomization.css';

const skinColors = ['#FFD1A1', '#F1C27D', '#E0AC69', '#C68642', '#8D5524', '#654321'];
const hairStyles = ['short', 'long', 'curly', 'bald', 'ponytail', 'bun'];
const hairColors = ['#3D2314', '#8B4513', '#DAA520', '#FFD700', '#FF6347', '#9370DB'];
const topClothings = ['tshirt', 'hoodie', 'sweater', 'tank', 'jacket', 'shirt'];
const bottomClothings = ['jeans', 'shorts', 'skirt', 'pants', 'leggings'];
const shoesOptions = ['sneakers', 'boots', 'sandals', 'heels', 'loafers'];

export default function AvatarCustomization() {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [avatar, setAvatar] = useState<Avatar>(
    user?.avatar || {
      skinColor: '#FFD1A1',
      hairStyle: 'short',
      hairColor: '#3D2314',
      topClothing: 'tshirt',
      bottomClothing: 'jeans',
      shoes: 'sneakers',
      accessories: []
    }
  );

  const handleSave = async () => {
    setLoading(true);
    try {
      await avatarAPI.updateAvatar(avatar);
      navigate('/game');
    } catch (err) {
      console.error('Failed to save avatar:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="avatar-container">
      <div className="avatar-panel">
        <h1>Customize Your Avatar</h1>

        <div className="customization-section">
          <h3>Skin Color</h3>
          <div className="color-options">
            {skinColors.map((color) => (
              <div
                key={color}
                className={`color-option ${avatar.skinColor === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setAvatar({ ...avatar, skinColor: color })}
              />
            ))}
          </div>
        </div>

        <div className="customization-section">
          <h3>Hair Style</h3>
          <div className="style-options">
            {hairStyles.map((style) => (
              <button
                key={style}
                className={`style-option ${avatar.hairStyle === style ? 'selected' : ''}`}
                onClick={() => setAvatar({ ...avatar, hairStyle: style })}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div className="customization-section">
          <h3>Hair Color</h3>
          <div className="color-options">
            {hairColors.map((color) => (
              <div
                key={color}
                className={`color-option ${avatar.hairColor === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setAvatar({ ...avatar, hairColor: color })}
              />
            ))}
          </div>
        </div>

        <div className="customization-section">
          <h3>Top Clothing</h3>
          <div className="style-options">
            {topClothings.map((clothing) => (
              <button
                key={clothing}
                className={`style-option ${avatar.topClothing === clothing ? 'selected' : ''}`}
                onClick={() => setAvatar({ ...avatar, topClothing: clothing })}
              >
                {clothing}
              </button>
            ))}
          </div>
        </div>

        <div className="customization-section">
          <h3>Bottom Clothing</h3>
          <div className="style-options">
            {bottomClothings.map((clothing) => (
              <button
                key={clothing}
                className={`style-option ${avatar.bottomClothing === clothing ? 'selected' : ''}`}
                onClick={() => setAvatar({ ...avatar, bottomClothing: clothing })}
              >
                {clothing}
              </button>
            ))}
          </div>
        </div>

        <div className="customization-section">
          <h3>Shoes</h3>
          <div className="style-options">
            {shoesOptions.map((shoe) => (
              <button
                key={shoe}
                className={`style-option ${avatar.shoes === shoe ? 'selected' : ''}`}
                onClick={() => setAvatar({ ...avatar, shoes: shoe })}
              >
                {shoe}
              </button>
            ))}
          </div>
        </div>

        <button className="save-btn" onClick={handleSave} disabled={loading}>
          {loading ? 'Saving...' : 'Save & Enter Game'}
        </button>
      </div>

      <div className="avatar-preview">
        <h2>Preview</h2>
        <div className="preview-box">
          <div className="avatar-display">
            <div
              className="avatar-body"
              style={{ backgroundColor: avatar.skinColor }}
            >
              <div className="avatar-head">
                <div
                  className="avatar-hair"
                  style={{ backgroundColor: avatar.hairColor }}
                  data-style={avatar.hairStyle}
                />
              </div>
              <div className="avatar-clothes">
                <div className="top">{avatar.topClothing}</div>
                <div className="bottom">{avatar.bottomClothing}</div>
                <div className="shoes">{avatar.shoes}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
