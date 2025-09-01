export const addPatient = async (patientData) => {
  try {
    const response = await fetch("https://emyxmp10r1.execute-api.ap-south-1.amazonaws.com/dev/add-patient", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(patientData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error adding patient:", error);
    return { error: "Error adding patient" };
  }
};
