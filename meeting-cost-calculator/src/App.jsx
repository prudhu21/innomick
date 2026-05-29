import { useState } from "react";

function App() {
  const [people, setPeople] = useState([]);
  const [name, setName] = useState("");
  const [hourlyCost, setHourlyCost] = useState("");
  const [duration, setDuration] = useState("");
  const [agenda, setAgenda] = useState("");
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editPersonId, setEditPersonId] = useState(null);

  const addPerson = () => {
  if (!name.trim() && !hourlyCost.trim()) {
    setError("Please fill both Person Name and Hourly Cost.");
    setSuccess("");
    return;
  }

  if (!name.trim()) {
    setError("Please enter Person Name.");
    return;
  }

  if (!/^[A-Za-z ]+$/.test(name)) {
    setError("Person Name should contain only letters.");
    return;
  }

  if (!hourlyCost.trim()) {
    setError("Please enter Hourly Cost.");
    return;
  }

  if (Number(hourlyCost) <= 0) {
    setError("Hourly Cost must be greater than 0.");
    return;
  }

  setError("");

  // EDIT PERSON
  if (editPersonId !== null) {
    const updatedPeople = people.map(person =>
      person.id === editPersonId
        ? {
            ...person,
            name,
            hourlyCost: Number(hourlyCost),
          }
        : person
    );

    setPeople(updatedPeople);
    setEditPersonId(null);

    setSuccess(`✅ ${name} updated successfully!`);

    setTimeout(() => {
      setSuccess("");
    }, 3000);

    setName("");
    setHourlyCost("");
    return;
  }

  // ADD PERSON
  setPeople([
    ...people,
    {
      id: Date.now(),
      name,
      hourlyCost: Number(hourlyCost),
    },
  ]);

  setSuccess(`✅ ${name} added successfully!`);

  setTimeout(() => {
    setSuccess("");
  }, 3000);

  setName("");
  setHourlyCost("");
};

const editPerson = person => {
    setName(person.name);
    setHourlyCost(person.hourlyCost);
    setEditPersonId(person.id);
  };


  const removePerson = id => {
    setPeople(people.filter(person => person.id !== id));
  };

  const totalHourlyCost = people.reduce(
    (sum, person) => sum + person.hourlyCost,
    0
  );

  const editMeeting = index => {
  const meeting = history[index];

  setAgenda(meeting.agenda);
  setDuration(meeting.duration);
  setEditIndex(index);
};

  const totalCost =
  Number(duration) > 0
    ? (
        totalHourlyCost *
        (Number(duration) / 60)
      ).toFixed(2)
    : 0;

  const costPerMinute =
  totalHourlyCost > 0
    ? (totalHourlyCost / 60).toFixed(2)
    : 0;

  const highestPaid =
  people.length > 0
    ? people.reduce((max, person) =>
        person.hourlyCost > max.hourlyCost
          ? person
          : max
      )
    : null;

const meetingType =
  Number(duration) <= 30
    ? "Short Meeting"
    : Number(duration) <= 60
    ? "Medium Meeting"
    : "Long Meeting";

const agendaQuality =
  agenda.length < 10
    ? "Poor"
    : agenda.length < 30
    ? "Average"
    : "Good";

const sortedPeople = [...people].sort(
  (a, b) => b.hourlyCost - a.hourlyCost
);

const savings =
  sortedPeople.length >= 2
    ? (
        (sortedPeople[0].hourlyCost +
          sortedPeople[1].hourlyCost) *
        (duration / 60)
      ).toFixed(2)
    : 0;

  const getRecommendation = () => {
  if (!agenda.trim()) {
    
    return "Please enter a meeting agenda.";
  }

  if (people.length === 0) {
    return "Please add participants.";
  }

  if (Number(duration) <= 0) {
    return "Please enter a valid meeting duration.";
  }

  if (totalCost < 5000) {
    return "✅ Worth conducting. Cost is reasonable.";
  }

  if (totalCost >= 5000 && totalCost < 10000) {
    return "⚠️ Moderate cost. Ensure the agenda justifies the time spent.";
  }

  return "❌ Expensive meeting. Consider reducing attendees or shortening the duration.";
};

  const saveMeeting = () => {
  if (!agenda.trim()) {
    alert("Please enter a meeting agenda.");
    return;
  }

  if (agenda.trim().length < 10) {
  alert("Meeting agenda must contain at least 10 characters.");
  return;
}

  const meetingData = {
    agenda,
    cost: totalCost,
    participants: people.length,
    duration,
  };

  if (editIndex !== null) {
    const updatedHistory = [...history];
    updatedHistory[editIndex] = meetingData;
    setHistory(updatedHistory);
    setEditIndex(null);
  } else {
    setHistory([...history, meetingData]);
  }

  setAgenda("");
};

  

  const deleteMeeting = index => {
    const confirmDelete = window.confirm(
    "Are you sure you want to delete this meeting?"
  );

  if (!confirmDelete) return;

  const updatedHistory = history.filter(
    (_, i) => i !== index
  );

  setHistory(updatedHistory);
};

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-6">
          Meeting Cost Calculator
        </h1>

        {/* Add Person */}

        <div className="grid md:grid-cols-3 gap-3 mb-4">
          <input
            type="text"
            placeholder="Person Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Hourly Cost"
            value={hourlyCost}
            onChange={e => setHourlyCost(e.target.value)}
            className="border p-2 rounded"
          />

          <button
              onClick={addPerson}
              className="bg-blue-500 text-white font-semibold px-5 py-2 rounded-xl
                        shadow-lg hover:bg-blue-600 hover:scale-105
                        hover:shadow-blue-300 hover:shadow-2xl
                        active:scale-95 transition-all duration-300"
            >
              {editPersonId !== null
                ? "Update Person"
                : "Add Person"}
            </button>
        </div>

        {/* Error Message */}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded mb-4">
            {success}
          </div>
        )}

        {/* People List */}

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">
            Participants
          </h2>

          {people.length === 0 ? (
            <p className="text-gray-500">
              No participants added.
            </p>
          ) : (
            people.map(person => (
              <div
                key={person.id}
                className="flex justify-between items-center border p-3 rounded mb-2"
              >
                <span>
                  {person.name} - ₹{person.hourlyCost}/hr
                </span>

                <div className="flex gap-2">
  <button
    onClick={() => editPerson(person)}
    className="bg-amber-500 text-white px-4 py-2 rounded-xl
               shadow-lg hover:bg-amber-600 hover:scale-105
               transition-all duration-300"
  >
    Edit
  </button>

  <button
    onClick={() => removePerson(person.id)}
    className="bg-red-500 text-white px-4 py-2 rounded-xl
               shadow-lg hover:bg-red-600 hover:scale-105
               transition-all duration-300"
  >
    Remove
  </button>
</div>
              </div>
            ))
          )}
        </div>

        <div className="bg-blue-100 p-4 rounded mb-6">
        <p>
          <strong>Total Participants:</strong> {people.length}
        </p>

        <p>
          <strong>Cost Per Minute:</strong> ₹{costPerMinute}
        </p>
      </div>

      {highestPaid && (
        <div className="bg-orange-100 p-4 rounded-xl mb-4 shadow-md">
          <strong>Highest Cost Participant:</strong>{" "}
          {highestPaid.name} (₹{highestPaid.hourlyCost}/hr)
        </div>
      )}

        {/* Duration */}

        <div className="mb-6">
          <label className="font-semibold block mb-2">
            Meeting Duration (Minutes)
          </label>

          <input
            type="number"
            placeholder="Enter duration"
            value={duration}
            onChange={e => setDuration(e.target.value)}
            className="border p-2 rounded w-full"
            min="0"
          />

          <div className="bg-indigo-100 p-4 rounded-xl mb-4 shadow-md">
            <strong>Meeting Type:</strong> {meetingType}
          </div>
        </div>

        {/* Total Cost */}

        <div className="bg-green-100 p-4 rounded mb-6">
          <h2 className="text-xl font-bold">
            Total Meeting Cost: ₹{totalCost}
          </h2>
        </div>

        {Number(totalCost) > 10000 && (
          <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-xl mb-4 shadow-md">
            ⚠️ Warning: This meeting is expensive. Consider reducing attendees or duration.
          </div>
        )}

        {/* Agenda */}

        <div className="mb-6">
          <label className="font-semibold block mb-2">
            Meeting Agenda
          </label>

          <textarea
            placeholder="Enter meeting agenda..."
            value={agenda}
            onChange={e => setAgenda(e.target.value)}
            className="border p-2 rounded w-full"
            rows="4"
          />
          {agenda && (
          <div className="bg-yellow-100 p-3 rounded-xl mt-2 shadow-md">
            <strong>Agenda Quality:</strong> {agendaQuality}
          </div>
        )}
        </div>

        {/* Recommendation */}

        <div className="bg-yellow-100 p-4 rounded mb-6">
          <h2 className="font-bold mb-2">
            Recommendation
          </h2>

          <p>{getRecommendation()}</p>
        </div>

        {people.length >= 2 && Number(duration) > 0 && (
          <div className="bg-green-100 p-4 rounded-xl mb-4 shadow-md">
            💡 If the two most expensive participants are excluded,
            you could save approximately ₹{savings}.
          </div>
        )}

        {/* Save Button */}

        <button
          onClick={saveMeeting}
          className="bg-purple-500 text-white font-semibold px-5 py-2 rounded-xl
                        shadow-lg hover:bg-purple-600 hover:scale-105
                        hover:shadow-purple-300 hover:shadow-2xl
                        active:scale-95 transition-all duration-300"
        >
          {editIndex !== null ? "Update Meeting" : "Save Meeting"}
        </button>

        {/* History */}

        <div>
          <h2 className="text-xl font-bold mb-3">
            Past Meetings
          </h2>

          {history.length === 0 ? (
            <p className="text-gray-500">
              No meeting history available.
            </p>
          ) : (
            history.map((item, index) => (
              <div
                key={index}
                className="border p-3 rounded mb-2"
              >
                <p>
                  <strong>Agenda:</strong> {item.agenda}
                </p>

                <p>
                  <strong>Cost:</strong> ₹{item.cost}
                </p>
                <button
                  onClick={() => editMeeting(index)}
                  className="bg-blue-500 text-white px-3 py-1 rounded mt-2 mr-2
                  shadow-lg hover:bg-blue-600 hover:scale-105
                  hover:shadow-blue-300 hover:shadow-2xl
                  active:scale-95 transition-all duration-300"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteMeeting(index)}
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-all duration-300 ml-2"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;