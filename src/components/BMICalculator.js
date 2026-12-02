import React, { useState } from 'react';
import { Activity, AlertCircle } from 'lucide-react';

const BMICalculator = () => {
  const [unit, setUnit] = useState('metric');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const getCategory = (bmi) => {
    if (bmi < 18.5)
      return {
        label: 'Underweight',
        color: '#0284c7',
        bg: '#eff6ff',
        advice: 'Consider a balanced diet with more calories and consult a nutritionist.'
      };
    if (bmi < 25)
      return {
        label: 'Normal Weight',
        color: '#0d9488',
        bg: '#f0fdfa',
        advice: 'Great! Maintain your healthy lifestyle with balanced diet and regular exercise.'
      };
    if (bmi < 30)
      return {
        label: 'Overweight',
        color: '#f59e0b',
        bg: '#fffbeb',
        advice: 'Consider increasing physical activity and reducing processed foods. Consult a doctor for guidance.'
      };
    return {
      label: 'Obese',
      color: '#dc2626',
      bg: '#fef2f2',
      advice: 'Please consult a healthcare professional for a personalized plan.'
    };
  };

  const calculate = () => {
    setError('');
    setResult(null);

    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w || h <= 0 || w <= 0) {
      setError('Please enter valid height and weight values.');
      return;
    }

    let bmi;
    if (unit === 'metric') {
      // height in cm, weight in kg
      const heightM = h / 100;
      bmi = w / (heightM * heightM);
    } else {
      // height in inches, weight in lbs
      bmi = (w / (h * h)) * 703;
    }

    if (bmi < 5 || bmi > 100) {
      setError('Please check your input values — the result seems unrealistic.');
      return;
    }

    setResult({
      value: bmi.toFixed(1),
      category: getCategory(bmi)
    });
  };

  const reset = () => {
    setHeight('');
    setWeight('');
    setResult(null);
    setError('');
  };

  const switchUnit = (newUnit) => {
    setUnit(newUnit);
    setHeight('');
    setWeight('');
    setResult(null);
    setError('');
  };

  return (
    <div className="card">
      <h2>BMI Calculator</h2>
      <p className="subtitle">Calculate your Body Mass Index</p>

      <div className="bmi-unit-toggle">
        <button
          className={unit === 'metric' ? 'active' : ''}
          onClick={() => switchUnit('metric')}
        >
          Metric (kg / cm)
        </button>
        <button
          className={unit === 'imperial' ? 'active' : ''}
          onClick={() => switchUnit('imperial')}
        >
          Imperial (lb / in)
        </button>
      </div>

      <div className="bmi-inputs">
        <div className="bmi-input-group">
          <label>
            Height ({unit === 'metric' ? 'cm' : 'inches'})
          </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder={unit === 'metric' ? 'e.g. 175' : 'e.g. 69'}
          />
        </div>

        <div className="bmi-input-group">
          <label>
            Weight ({unit === 'metric' ? 'kg' : 'lbs'})
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder={unit === 'metric' ? 'e.g. 70' : 'e.g. 154'}
          />
        </div>
      </div>

      <div className="bmi-actions">
        <button className="analyze-btn" onClick={calculate}>
          Calculate BMI
        </button>
        <button className="reset-btn" onClick={reset}>
          Reset
        </button>
      </div>

      {error && (
        <div className="bmi-error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div
          className="bmi-result"
          style={{ background: result.category.bg, borderLeftColor: result.category.color }}
        >
          <div className="bmi-value-wrapper">
            <Activity size={28} style={{ color: result.category.color }} />
            <div>
              <p className="bmi-label">Your BMI</p>
              <p className="bmi-value" style={{ color: result.category.color }}>
                {result.value}
              </p>
            </div>
          </div>

          <div className="bmi-category" style={{ color: result.category.color }}>
            {result.category.label}
          </div>

          <p className="bmi-advice">{result.category.advice}</p>

          <div className="bmi-scale">
            <div className="bmi-scale-bar">
              <span className="seg underweight" title="Underweight (<18.5)"></span>
              <span className="seg normal" title="Normal (18.5–24.9)"></span>
              <span className="seg overweight" title="Overweight (25–29.9)"></span>
              <span className="seg obese" title="Obese (30+)"></span>
            </div>
            <div className="bmi-scale-labels">
              <span>Under</span>
              <span>Normal</span>
              <span>Over</span>
              <span>Obese</span>
            </div>
          </div>

          <div className="disclaimer">
            ⚠️ BMI is a general indicator and doesn't account for muscle mass, age, or body composition. Always consult a healthcare professional.
          </div>
        </div>
      )}
    </div>
  );
};

export default BMICalculator;