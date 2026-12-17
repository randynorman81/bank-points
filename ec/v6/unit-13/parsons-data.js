/* Unit 13 Parsons puzzles (some MicroPython in Wokwi). Edit the steps here, then reload. Keep the indentation in each code piece. */
window.V6_PARSONS = {
  unit: "13",
  title: "Unit 13: Artificial Intelligence in Embedded Systems",
  lessons: {
    "13.1": {
      title: "AI on a Small Device",
      problems: [
        {
          title: "Inference on a device",
          story: "Put the steps of a small device recognizing a sound, in order.",
          steps: [
            "The microphone records a short window of sound",
            "The device turns the sound into features",
            "A small trained model computes a score for each label",
            "The device acts on the label with the highest score"
          ],
          decoys: ["The device sends the sound to a printer"],
          why: "On-device AI runs a trained model locally: it takes features in and produces a label out, with no cloud needed."
        },
        {
          title: "Training vs. using a model",
          story: "Put the steps of building a small AI system, in order.",
          steps: [
            "Collect labeled examples",
            "Train the model on a computer with the examples",
            "Copy the small trained model to the device",
            "The device uses the model to make predictions"
          ],
          decoys: [],
          why: "Training is usually done on a computer. The device usually only runs the finished model."
        },
        {
          title: "Why run AI locally?",
          story: "Put the steps of why a device runs AI locally instead of in the cloud, in order.",
          steps: [
            "The device must respond within a short time",
            "The internet connection may be slow or missing",
            "Keeping data on the device protects privacy",
            "The device runs the model itself"
          ],
          decoys: ["The device runs the model to make the screen brighter"],
          why: "Local AI is fast, works offline, and keeps raw data on the device."
        },
        {
          title: "Limits of small models",
          story: "Put the steps of a small model failing on new data, in order.",
          steps: [
            "The model was trained on examples from one setting",
            "The device is used in a different setting",
            "The new data looks different from the training data",
            "The model's predictions become less accurate"
          ],
          decoys: [],
          why: "A model only knows the patterns in its training data. New conditions can make it wrong."
        }
      ]
    },
    "13.2": {
      title: "Teaching a Machine by Example",
      problems: [
        {
          title: "Store the examples",
          story: "Put the lines that store labeled examples, in order.",
          steps: [
            "examples = {'dark': [], 'bright': []}",
            "examples['dark'].append(120)",
            "examples['dark'].append(150)",
            "examples['bright'].append(800)"
          ],
          decoys: ["examples['dark'] = 'sunny'"],
          why: "Each label holds a list of example readings. The list grows as you add examples."
        },
        {
          title: "Nearest average",
          story: "Put the lines that compute the average of each label, in order.",
          steps: [
            "avg = {}",
            "for label in examples:",
            "    avg[label] = sum(examples[label]) / len(examples[label])"
          ],
          decoys: [],
          why: "The average of each label's examples is that label's center."
        },
        {
          title: "Classify a new reading",
          story: "Put the lines that label a new reading with the closest average, in order.",
          steps: [
            "def classify(x):",
            "    best = None",
            "    best_dist = 99999",
            "    for label in avg:",
            "        d = abs(x - avg[label])",
            "        if d < best_dist:",
            "            best_dist = d",
            "            best = label",
            "    return best"
          ],
          decoys: ["    return x * 2"],
          why: "The function finds the label whose average is closest to the new reading and returns it."
        },
        {
          title: "Trace a classification",
          story: "Put the steps of tracing classify(500) when the averages are dark 135 and bright 800, in order.",
          steps: [
            "The distance to dark is 365",
            "The distance to bright is 300",
            "300 is smaller than 365, so the best label is bright",
            "classify returns bright"
          ],
          decoys: [],
          why: "Tracing the distances shows why the reading is labeled bright. The smaller distance wins."
        }
      ]
    },
    "13.3": {
      title: "Errors, Bias, and Confusion Matrices",
      problems: [
        {
          title: "Build a confusion matrix",
          story: "Put the steps of building a confusion matrix for a two-label classifier, in order.",
          steps: [
            "List the true label and the predicted label for each test",
            "Count the true positives and true negatives",
            "Count the false positives and false negatives",
            "Read the accuracy from the diagonal"
          ],
          decoys: ["Count the number of colors in the chart"],
          why: "A confusion matrix separates correct predictions from each kind of error."
        },
        {
          title: "Two kinds of error",
          story: "Put the steps of checking a classifier's two error types, in order.",
          steps: [
            "Find the false positives: predicted yes, but the true answer was no",
            "Find the false negatives: predicted no, but the true answer was yes",
            "Decide which error is more harmful for this use",
            "Adjust the threshold to balance them"
          ],
          decoys: [],
          why: "Each error type has its own cost. The right balance depends on what the classifier is used for."
        },
        {
          title: "How bias enters",
          story: "Put the steps of bias entering a classifier through its data, in order.",
          steps: [
            "The training examples come mostly from one group or one setting",
            "The model learns the patterns of that group or setting",
            "The model performs worse on other groups or settings",
            "Testing must include all the groups and settings it will meet"
          ],
          decoys: [],
          why: "A model can only be as fair as the data it learned from and the tests it passed."
        },
        {
          title: "Accuracy can mislead",
          story: "Put the steps of why accuracy alone can hide a problem, in order.",
          steps: [
            "A test set is 95 percent one label",
            "A model that always predicts that label gets 95 percent accuracy",
            "The model misses every example of the rare label",
            "The confusion matrix shows the problem that accuracy hides"
          ],
          decoys: [],
          why: "High accuracy can come from always guessing the common answer. The matrix shows what is really happening."
        }
      ]
    },
    "13.4": {
      title: "Unit Check: Designing an On-Device Classifier",
      problems: [
        {
          title: "Design plan",
          story: "Put the steps of designing an on-device classifier, in order.",
          steps: [
            "Define the labels and what each one means",
            "Collect examples for every label, from more than one setting",
            "Train the model and test it on examples it did not see",
            "Build the confusion matrix and choose a threshold"
          ],
          decoys: ["Pick the device's case color first"],
          why: "Define the labels, collect varied data, test on unseen examples, then measure errors and set the threshold."
        },
        {
          title: "Test on unseen data",
          story: "Put the steps of a fair test of a classifier, in order.",
          steps: [
            "Split the examples into training and test sets",
            "Train only on the training set",
            "Test only on the test set",
            "Report the accuracy and the confusion matrix from the test set"
          ],
          decoys: ["Test on the same examples used for training"],
          why: "Testing on examples the model did not train on is the only fair check of how it will do on new data."
        },
        {
          title: "Improve the weak label",
          story: "Put the steps of improving a label the classifier misses, in order.",
          steps: [
            "Find the label with the most false negatives",
            "Collect more examples of that label, from new conditions",
            "Retrain and test again",
            "Compare the new confusion matrix with the old one"
          ],
          decoys: [],
          why: "Targeted data improves the weakest label, and comparing matrices shows whether it helped."
        },
        {
          title: "Limit and report",
          story: "Put the parts of a classifier limit report in order.",
          steps: [
            "The labels and the data used",
            "The confusion matrix from the test set",
            "The settings where the classifier is weak",
            "The use cases where it should not be trusted"
          ],
          decoys: ["A photo of the device's packaging"],
          why: "A useful report states the data, the results, the weak settings, and the uses to avoid."
        }
      ]
    }
  }
};
