// Machine Learning — beginner lessons in simple English.
export const mlLessons = [
  {
    step: 1, icon: "🤖", title: "What is machine learning?",
    text: "Machine learning (ML) is teaching computers to learn patterns from examples, instead of writing every rule by hand. Show it many examples, and it finds the pattern itself.",
    points: ["Normal program: human writes rules → computer follows them", "Machine learning: human gives examples → computer learns rules", "Example: show 10,000 labelled spam and good emails → it learns to spot spam", "ML is a part of AI; deep learning is a part of ML"],
  },
  {
    step: 2, icon: "🧠", title: "AI vs ML vs deep learning",
    text: "Three circles, one inside another. AI is the biggest dream: machines doing smart tasks. ML is one way to reach it. Deep learning is ML with large neural networks.",
    points: ["AI: any smart machine behaviour — chatbots, robots, recommendations", "Machine learning: learning patterns from data", "Deep learning: many-layer neural networks learning from huge data", "This app's assistant uses stored knowledge; real ML models learn from data"],
  },
  {
    step: 3, icon: "👨‍🏫", title: "Supervised learning",
    text: "Learning with a teacher: every example has the correct answer (label). The model learns to predict answers for new examples.",
    points: ["Classification: spam or not spam, sick or healthy, cat or dog", "Regression: predict a number — house price, tomorrow's temperature", "Needs labelled data: examples with known answers", "Used in phishing and malware detection"],
  },
  {
    step: 4, icon: "🔍", title: "Unsupervised learning",
    text: "Learning without answers: the model groups similar things by itself and finds hidden structure in data.",
    points: ["Clustering: group customers or network traffic by similarity", "Anomaly detection: find the strange one that does not fit", "No labels needed — only data", "Used to spot unusual logins and attacks"],
  },
  {
    step: 5, icon: "🏆", title: "Reinforcement learning",
    text: "Learning by trial, error and reward — like training with points. Good actions earn reward; bad actions lose points. The agent learns the best strategy.",
    points: ["Agent acts, environment rewards or punishes", "Used in games, robots and self-driving research", "Needs many trials — often in simulation first", "Safety matters: rewards must match true goals"],
  },
  {
    step: 6, icon: "📊", title: "Data, features, training, testing",
    text: "Every ML project follows the same honest cycle. Data quality decides everything: garbage in, garbage out.",
    points: ["Data: examples collected — must be true, fair and permitted", "Features: the clues the model uses, e.g. sender, links, urgent words in an email", "Training: model studies training examples and adjusts itself", "Testing: check on new examples it never saw — the real exam", "Model: the trained result, ready to predict"],
  },
  {
    step: 7, icon: "🕸", title: "Neural networks",
    text: "A neural network is layers of small units (neurons) connected together, loosely inspired by the brain. Each connection has a strength (weight) that training adjusts.",
    points: ["Input layer receives features; output layer gives the answer", "Hidden layers find deeper patterns — many layers = deep learning", "Training adjusts weights to reduce errors, step by step", "Powers image recognition, translation and large language models"],
  },
  {
    step: 8, icon: "🛡", title: "ML in cybersecurity",
    text: "Defenders use ML to watch more than humans can. Models learn what normal looks like, then flag the abnormal for human judgment.",
    points: ["Phishing detection: learn fake-message patterns, block them early", "Malware detection: recognise harmful behaviour, even new variants", "Anomaly detection: unusual login time, place or data movement", "Alert sorting: thousands of alerts ranked so humans see real danger first", "Warning: criminals misuse AI too — always verify money and code requests"],
  },
  {
    step: 9, icon: "🐍", title: "Python and ML libraries",
    text: "Python is the main language of machine learning: simple to read, with powerful free libraries. Learn Python basics first, then these tools.",
    points: ["NumPy: fast numbers and arrays", "Pandas: data tables — clean and explore data", "scikit-learn: classic ML — classification, clustering, regression", "TensorFlow / PyTorch: deep learning and neural networks", "Jupyter Notebook: practise step by step in the browser"],
  },
  {
    step: 10, icon: "🚀", title: "Your ML learning path",
    text: "One step at a time, with small projects. Mathematics helps, but you can start practising before mastering it.",
    points: ["1. Computer basics + Python basics", "2. NumPy and Pandas: handle data", "3. scikit-learn: first model — e.g. spam classifier", "4. Evaluate honestly: test data, accuracy, mistakes", "5. Neural networks with TensorFlow or PyTorch", "6. Apply to defence: phishing or anomaly detection project"],
  },
];

export const mlExamples = [
  { icon: "📧", title: "Spam & phishing filters", text: "Models learn fake-message clues — urgent words, strange links, unknown senders — and protect your inbox." },
  { icon: "🦠", title: "Malware detection", text: "Instead of only known virus signatures, ML recognises harmful behaviour patterns in new files." },
  { icon: "🚨", title: "Anomaly detection", text: "Learn normal logins and traffic; flag the 3 a.m. login from a far country for a human to check." },
  { icon: "🗣", title: "Voice & language", text: "Speech recognition, translation and chatbots are deep learning trained on huge text and audio data." },
  { icon: "📷", title: "Image recognition", text: "Neural networks learn shapes and patterns to recognise objects, handwriting and medical images." },
  { icon: "🌾", title: "Farming & health", text: "Predict crop disease from leaf photos, weather patterns, and help doctors spot disease earlier." },
];

export const mlSnippets = [
  {
    title: "Install the ML libraries",
    code: "pip install numpy pandas scikit-learn",
    note: "Run in your terminal. Add tensorflow or torch later for deep learning.",
  },
  {
    title: "Your first model: learn from examples",
    code: "from sklearn.tree import DecisionTreeClassifier\n\n# Features: [has_link, urgent_words, unknown_sender]\nX = [[1, 3, 1], [0, 0, 0], [1, 2, 1], [0, 1, 0]]\ny = [\"phishing\", \"good\", \"phishing\", \"good\"]\n\nmodel = DecisionTreeClassifier()\nmodel.fit(X, y)          # training: learn the pattern\nprint(model.predict([[1, 3, 1]]))  # predict a new email",
    note: "Supervised learning: examples with answers train the model to judge new emails.",
  },
  {
    title: "Explore data with Pandas",
    code: "import pandas as pd\n\ndata = pd.read_csv(\"emails.csv\")\nprint(data.head())       # first rows\nprint(data.describe())   # summary numbers",
    note: "Always look at your data before training. Garbage in, garbage out.",
  },
  {
    title: "Test honestly: train/test split",
    code: "from sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25)\nmodel.fit(X_train, y_train)\nprint(accuracy_score(y_test, model.predict(X_test)))",
    note: "Test on examples the model never saw — that is the real exam.",
  },
];

export const mlGlossary = [
  ["Machine learning", "Computers learning patterns from examples instead of hand-written rules."],
  ["Model", "The trained result that makes predictions."],
  ["Training", "The model studying examples and adjusting itself."],
  ["Data", "Examples the model learns from. Quality decides everything."],
  ["Feature", "One clue the model uses, e.g. urgent words in an email."],
  ["Label", "The correct answer attached to a training example."],
  ["Classification", "Predicting a category: spam or good."],
  ["Regression", "Predicting a number: price or temperature."],
  ["Clustering", "Grouping similar things without labels."],
  ["Anomaly", "Something strange that does not fit the normal pattern."],
  ["Neural network", "Layers of connected units that learn patterns."],
  ["Deep learning", "ML with many-layer neural networks and huge data."],
  ["Overfitting", "Memorising training examples but failing on new ones."],
  ["Accuracy", "How often predictions are correct on test data."],
];
