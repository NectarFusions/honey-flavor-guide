import React, { useState } from 'react';

const HoneyFlavorGuide = () => {
  const [step, setStep] = useState('welcome');
  const [preferences, setPreferences] = useState({
    profile: null,
    intensity: null,
    use: null
  });


  const honeyFlavors = {
    Natural: {
      name: 'Natural Raw Unfiltered Honey',
      description: 'Pure, unadulterated honey with all the natural goodness',
      uses: ['Baking', 'Sweetening', 'Health & wellness'],
      profiles: ['minimalist'],
      intensity: 'mild'
    },
    Applewood: {
      name: 'Applewood / Smoked Applewood',
      description: 'Warm, smoky, with subtle fruity undertones',
      uses: ['Glazing meats', 'BBQ', 'Cheese pairings'],
      profiles: ['smoky', 'savory'],
      intensity: 'medium'
    },
    Blueberry: {
      name: 'Blueberry',
      description: 'Bright berry flavor with natural sweetness',
      uses: ['Yogurt topping', 'Smoothies', 'Baking'],
      profiles: ['fruity'],
      intensity: 'medium'
    },
    Cinnamon: {
      name: 'Cinnamon',
      description: 'Warm, spiced comfort with cozy notes',
      uses: ['Coffee & tea', 'Oatmeal', 'Toast'],
      profiles: ['warm', 'spiced'],
      intensity: 'medium'
    },
    Cocoa: {
      name: 'Cocoa',
      description: 'Rich chocolate flavor without being heavy',
      uses: ['Chocolate milk', 'Desserts', 'Baking'],
      profiles: ['indulgent', 'warm'],
      intensity: 'medium'
    },
    DragonFruit: {
      name: 'Dragon Fruit',
      description: 'Exotic and tropical with subtle floral notes',
      uses: ['Smoothies', 'Desserts', 'Beverages'],
      profiles: ['fruity', 'exotic'],
      intensity: 'light'
    },
    Elderberry: {
      name: 'Elderberry',
      description: 'Sophisticated berry flavor with depth',
      uses: ['Wellness drinks', 'Cocktails', 'Baking'],
      profiles: ['fruity', 'warm'],
      intensity: 'medium'
    },
    Espresso: {
      name: 'Espresso',
      description: 'Bold coffee flavor for the caffeine lover',
      uses: ['Coffee drinks', 'Desserts', 'Glazes'],
      profiles: ['bold', 'indulgent'],
      intensity: 'high'
    },
    JalapenoLime: {
      name: 'Jalapeño Lime',
      description: 'Spicy kick with bright citrus refreshment',
      uses: ['Margarita sweetener', 'Hot sauce', 'Bold cooking'],
      profiles: ['spicy', 'bold'],
      intensity: 'high'
    },
    Lemon: {
      name: 'Lemon',
      description: 'Bright, fresh, and zesty citrus notes',
      uses: ['Tea', 'Lemonade', 'Salad dressing'],
      profiles: ['fruity', 'fresh'],
      intensity: 'medium'
    },
    Vanilla: {
      name: 'Madagascar Vanilla',
      description: 'Classic vanilla flavor, smooth and comforting',
      uses: ['Coffee & tea', 'Baking', 'Yogurt'],
      profiles: ['warm', 'classic'],
      intensity: 'light'
    },
    Peach: {
      name: 'Peach',
      description: 'Sweet, juicy peach with natural charm',
      uses: ['Iced tea', 'Yogurt', 'Baking'],
      profiles: ['fruity', 'sweet'],
      intensity: 'light'
    },
    Chipotle: {
      name: 'Smoky Chipotle',
      description: 'Smoky heat with sophisticated depth',
      uses: ['Cooking', 'Glazes', 'Bold flavors'],
      profiles: ['spicy', 'smoky', 'savory'],
      intensity: 'high'
    },
    Strawberry: {
      name: 'Strawberry',
      description: 'Classic strawberry sweetness',
      uses: ['Yogurt', 'Smoothies', 'Desserts'],
      profiles: ['fruity', 'sweet'],
      intensity: 'light'
    },
    ThaiPepper: {
      name: 'Thai Hot Pepper',
      description: 'Intense heat with complex spice notes',
      uses: ['Asian cooking', 'Bold recipes', 'Adventurous chefs'],
      profiles: ['spicy', 'bold'],
      intensity: 'extreme'
    }
  };

  const getRecommendations = () => {
    const allFlavors = Object.values(honeyFlavors);
    
    const intensityLevels = {
      'light': ['light'],
      'medium': ['light', 'medium'],
      'bold': ['medium', 'high', 'extreme']
    };
    
    // Attempt 1: Match all three criteria
    let attempt1 = allFlavors;
    if (preferences.profile) {
      attempt1 = attempt1.filter(flavor => flavor.profiles.includes(preferences.profile));
    }
    if (preferences.intensity) {
      attempt1 = attempt1.filter(flavor => intensityLevels[preferences.intensity]?.includes(flavor.intensity));
    }
    if (preferences.use) {
      attempt1 = attempt1.filter(flavor => flavor.uses.includes(preferences.use));
    }
    if (attempt1.length > 0) return attempt1.slice(0, 3);
    
    // Attempt 2: Match profile + intensity
    let attempt2 = allFlavors;
    if (preferences.profile) {
      attempt2 = attempt2.filter(flavor => flavor.profiles.includes(preferences.profile));
    }
    if (preferences.intensity) {
      attempt2 = attempt2.filter(flavor => intensityLevels[preferences.intensity]?.includes(flavor.intensity));
    }
    if (attempt2.length > 0) return attempt2.slice(0, 3);
    
    // Attempt 3: Match just profile
    let attempt3 = allFlavors;
    if (preferences.profile) {
      attempt3 = attempt3.filter(flavor => flavor.profiles.includes(preferences.profile));
    }
    if (attempt3.length > 0) return attempt3.slice(0, 3);
    
    // Attempt 4: Match just intensity
    let attempt4 = allFlavors;
    if (preferences.intensity) {
      attempt4 = attempt4.filter(flavor => intensityLevels[preferences.intensity]?.includes(flavor.intensity));
    }
    if (attempt4.length > 0) return attempt4.slice(0, 3);
    
    // Fallback: Return first 3
    return allFlavors.slice(0, 3);
  };

  const handleQuizAnswer = (question, value) => {
    setPreferences(prev => ({
      ...prev,
      [question]: value
    }));
  };

  const isQuizComplete = preferences.profile && preferences.intensity && preferences.use;
  const recommendations = getRecommendations();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-6">
          <h1 className="text-4xl font-bold text-amber-900 mb-2">🍯 Honey Flavor Guide</h1>
          <p className="text-amber-700 text-lg">Find Your Perfect Infused Honey</p>
        </div>

        {/* Welcome Screen */}
        {step === 'welcome' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-6xl mb-6">🐝</div>
            <h2 className="text-2xl font-bold text-amber-900 mb-4">Welcome!</h2>
            <p className="text-amber-800 mb-6 text-lg">
              Not sure which infused honey is right for you? Let's find your perfect match with our quick flavor guide!
            </p>
            <button
              onClick={() => setStep('quiz')}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors"
            >
              Start the Quiz →
            </button>
          </div>
        )}

        {/* Quiz Screen */}
        {step === 'quiz' && (
          <div className="space-y-6">
            {/* Question 1: Flavor Profile */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-amber-900 mb-4">What flavor profile appeals to you?</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'fruity', label: '🍓 Fruity & Sweet' },
                  { value: 'warm', label: '☕ Warm & Cozy' },
                  { value: 'spicy', label: '🌶️ Spicy & Bold' },
                  { value: 'smoky', label: '💨 Smoky & Savory' },
                  { value: 'fresh', label: '🍋 Fresh & Bright' },
                  { value: 'indulgent', label: '✨ Rich & Indulgent' },
                  { value: 'exotic', label: '🌴 Exotic & Tropical' },
                  { value: 'minimalist', label: '🌾 Pure & Simple' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleQuizAnswer('profile', option.value)}
                    className={`p-4 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                      preferences.profile === option.value
                        ? 'bg-amber-600 text-white shadow-lg scale-105'
                        : 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2: Intensity */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-amber-900 mb-4">How adventurous are your taste buds?</h3>
              <div className="space-y-3">
                {[
                  { value: 'light', label: '☁️ Subtle & Gentle', desc: 'Delicate flavors that don\'t overpower' },
                  { value: 'medium', label: '⭐ Balanced & Flavorful', desc: 'Good flavor presence without being intense' },
                  { value: 'bold', label: '🔥 Bold & Adventurous', desc: 'Strong, distinctive, and daring flavors' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleQuizAnswer('intensity', option.value)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      preferences.intensity === option.value
                        ? 'bg-amber-600 text-white shadow-lg'
                        : 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                    }`}
                  >
                    <div className="font-bold">{option.label}</div>
                    <div className="text-sm opacity-90">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Question 3: Use Case */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-amber-900 mb-4">How do you plan to use it?</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Baking',
                  'Coffee & tea',
                  'Yogurt topping',
                  'Cooking',
                  'Smoothies',
                  'Cocktails'
                ].map(use => (
                  <button
                    key={use}
                    onClick={() => handleQuizAnswer('use', use)}
                    className={`p-4 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                      preferences.use === use
                        ? 'bg-amber-600 text-white shadow-lg'
                        : 'bg-amber-50 text-amber-900 hover:bg-amber-100'
                    }`}
                  >
                    {use}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Button */}
            {isQuizComplete && (
              <button
                onClick={() => {
                  setStep('results');
                }}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors shadow-lg"
              >
                See My Recommendations →
              </button>
            )}
          </div>
        )}

        {/* Results Screen */}
        {step === 'results' && (
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 text-center">
              <h2 className="text-2xl font-bold text-amber-900 mb-2">Your Perfect Match! 🎯</h2>
              <p className="text-amber-700 mb-4">
                Based on your preferences, we found {recommendations.length} honey flavors you'll love:
              </p>
              <button
                onClick={() => {
                  setStep('quiz');
                  setPreferences({ profile: null, intensity: null, use: null });
                }}
                className="text-amber-600 hover:text-amber-700 font-semibold underline"
              >
                ← Start Over
              </button>
            </div>

            {recommendations.length > 0 && (
              <div className="grid gap-4 mb-6">
                {recommendations.map((flavor, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-amber-600">
                    <h3 className="text-xl font-bold text-amber-900 mb-2">{flavor.name}</h3>
                    <p className="text-amber-800 mb-4">{flavor.description}</p>
                    <div className="mb-3">
                      <span className="text-sm font-semibold text-amber-700">Perfect for: </span>
                      <div className="text-sm text-amber-600 flex flex-wrap gap-2 mt-1">
                        {flavor.uses.map((use, i) => (
                          <span key={i} className="bg-amber-100 px-3 py-1 rounded-full">
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-amber-700">Intensity:</span>
                      <div className="flex gap-1">
                        {['●', '●', '●'].map((dot, i) => (
                          <span
                            key={i}
                            className={
                              (flavor.intensity === 'light' && i < 1) ||
                              (flavor.intensity === 'medium' && i < 2) ||
                              (flavor.intensity === 'high' && i < 3) ||
                              (flavor.intensity === 'extreme' && i < 3)
                                ? 'text-amber-600 text-lg'
                                : 'text-amber-200 text-lg'
                            }
                          >
                            {dot}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* VIP Signup CTA */}
            <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
              <p className="text-amber-900 font-bold text-center mb-3">
                🎁 Get Exclusive Perks!
              </p>
              <p className="text-amber-800 text-sm text-center mb-4">
                Join our Honey VIP community and be the first to know about new flavors, exclusive discounts, and special offers when we launch!
              </p>
              <a
                href="https://www.cognitoforms.com/NectarFusions2/HoneyVIPSignup"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-lg transition-colors text-center"
              >
                Join Honey VIP List 🐝
              </a>
              <p className="text-xs text-amber-700 text-center mt-3">
                ✓ Quick & easy signup
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-amber-700 text-sm">
          <p>NectarFusions: Nature's Happiness | Honey Infused</p>
        </div>
      </div>
    </div>
  );
};

export default HoneyFlavorGuide;