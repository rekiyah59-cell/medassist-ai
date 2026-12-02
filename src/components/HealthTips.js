import React, { useState } from 'react';

const tipsData = [
  {
    category: 'Nutrition',
    icon: '🥗',
    tips: [
      'Eat 5 servings of fruits and vegetables daily',
      'Drink at least 8 glasses of water',
      'Limit processed foods and added sugars',
      'Include protein in every meal'
    ]
  },
  {
    category: 'Exercise',
    icon: '🏃',
    tips: [
      'Get 150 minutes of moderate exercise weekly',
      'Take short walking breaks every hour',
      'Include strength training twice a week',
      'Stretch daily to improve flexibility'
    ]
  },
  {
    category: 'Sleep',
    icon: '😴',
    tips: [
      'Aim for 7-9 hours of sleep per night',
      'Maintain consistent sleep schedule',
      'Avoid screens 1 hour before bed',
      'Keep bedroom cool and dark'
    ]
  },
  {
    category: 'Mental Health',
    icon: '🧠',
    tips: [
      'Practice meditation or deep breathing',
      'Connect with friends and family regularly',
      'Take breaks from social media',
      'Seek help if feeling overwhelmed'
    ]
  },
  {
    category: 'Hydration',
    icon: '💧',
    tips: [
      'Drink water throughout the day, not just when thirsty',
      'Aim for 8 cups (2 liters) of water daily',
      'Increase intake during exercise or hot weather',
      'Limit sugary drinks and excess caffeine',
      'Check urine color — pale yellow means well hydrated'
    ]
  }
];

const HealthTips = () => {
  const [selectedCategory, setSelectedCategory] = useState('Nutrition');

  const current = tipsData.find((t) => t.category === selectedCategory);

  return (
    <div className="card">
      <h2>Health Tips</h2>
      <p className="subtitle">Daily wellness recommendations</p>

      <div className="tip-categories">
        {tipsData.map((t) => (
          <button
            key={t.category}
            className={`category-btn ${selectedCategory === t.category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(t.category)}
          >
            <span style={{ fontSize: '1.5rem' }}>{t.icon}</span>
            <span>{t.category}</span>
          </button>
        ))}
      </div>

      <div className="tips-list">
        <h3>
          {current.icon} {current.category}
        </h3>
        <ul>
          {current.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HealthTips;