// const dateElement = document.getElementById("date");

// const medicineName = document.getElementById("medicineName");
// const dosage = document.getElementById("dosage");
// const medicineTime = document.getElementById("medicineTime");
// const compartment = document.getElementById("compartment");

// const addMedicineButton = document.getElementById("addMedicine");
// const medicineList = document.getElementById("medicineList");

// const totalDoses = document.getElementById("totalDoses");
// const takenDoses = document.getElementById("takenDoses");
// const pendingDoses = document.getElementById("pendingDoses");
// const missedDoses = document.getElementById("missedDoses");

// const today = new Date();

// dateElement.textContent = today.toLocaleDateString();


// // Add Medicine

// addMedicineButton.addEventListener("click", function () {

//     if (
//         medicineName.value === "" ||
//         dosage.value === "" ||
//         medicineTime.value === "" ||
//         compartment.value === ""
//     ) {
//         alert("Please fill all fields.");
//         return;
//     }

//     const card = document.createElement("div");

//     card.className = "medicine-card";

//     card.dataset.time = medicineTime.value;
//     card.dataset.status = "pending";

//     card.innerHTML = `
//         <div>
//             <h3>💊 ${medicineName.value}</h3>
//             <p>Dosage: ${dosage.value}</p>
//             <p>Time: ${medicineTime.value}</p>
//             <p>Compartment: ${compartment.value}</p>
//         </div>

//         <div class="status pending">
//             ⏳ PENDING
//         </div>
//     `;

//     medicineList.appendChild(card);

//     medicineName.value = "";
//     dosage.value = "";
//     medicineTime.value = "";
//     compartment.value = "";

//     updateSummary();

//     alert("Medicine added successfully!");
// });


// // Check Medicine Time

// function checkMedicineTime() {

//     const now = new Date();

//     const currentHour = String(now.getHours()).padStart(2, "0");
//     const currentMinute = String(now.getMinutes()).padStart(2, "0");

//     const currentTime = currentHour + ":" + currentMinute;

//     const medicines = document.querySelectorAll(".medicine-card");

//     medicines.forEach(function (card) {

//         const medicineTime = card.dataset.time;
//         const status = card.dataset.status;

//         if (currentTime === medicineTime && status === "pending") {

//             card.dataset.status = "reminder";

//             const statusElement = card.querySelector(".status");

//             statusElement.className = "status pending";

//             statusElement.textContent = "🔔 TAKE NOW";

//             alert("🔔 Medicine Reminder!\n\nIt is time to take your medicine.");

//             updateSummary();
//         }

//     });
// }


// // Run time checking every second

// setInterval(checkMedicineTime, 1000);


// // Update Summary

// function updateSummary() {

//     const medicines = document.querySelectorAll(".medicine-card");

//     totalDoses.textContent = medicines.length;

//     let taken = 0;
//     let pending = 0;
//     let missed = 0;

//     medicines.forEach(function (card) {

//         const status = card.dataset.status;

//         if (status === "taken") {
//             taken++;
//         }

//         else if (status === "pending" || status === "reminder") {
//             pending++;
//         }

//         else if (status === "missed") {
//             missed++;
//         }

//     });

//     takenDoses.textContent = taken;
//     pendingDoses.textContent = pending;
//     missedDoses.textContent = missed;
// }



// ==========================================
// SMART MEDICINE REMINDER SYSTEM
// ==========================================


// ---------- HTML ELEMENTS ----------

// const caregiverAlerts =
//     document.getElementById("caregiverAlerts");
// const db = window.firebaseDB;
// const { collection, addDoc,getDocs } = window.firebaseFirestore;
// async function loadMedicinesFromFirebase() {
//     try {
//         const querySnapshot = await getDocs(collection(db, "medicines"));

//         querySnapshot.forEach(function(doc) {
//             const medicine = doc.data();

//             console.log("Medicine loaded from Firebase:", medicine);
//         });

//     } catch (error) {
//         console.error("Error loading medicines:", error);
//     }
// }

// const dateElement = document.getElementById("date");

// const medicineName = document.getElementById("medicineName");
// const dosage = document.getElementById("dosage");
// const medicineTime = document.getElementById("medicineTime");
// const compartment = document.getElementById("compartment");

// const addMedicineButton = document.getElementById("addMedicine");
// const medicineList = document.getElementById("medicineList");

// const totalDoses = document.getElementById("totalDoses");
// const takenDoses = document.getElementById("takenDoses");
// const pendingDoses = document.getElementById("pendingDoses");
// const missedDoses = document.getElementById("missedDoses");


// // ---------- SETTINGS ----------

// // For testing:
// // Medicine becomes MISSED after 60 seconds
// // if the patient does not confirm it.

// const MISSED_AFTER_MS = 60 * 1000;


// // ---------- DATE ----------

// dateElement.textContent = new Date().toLocaleDateString();


// // ==========================================
// // SOUND SYSTEM
// // ==========================================

// let audioContext = null;
// let soundInterval = null;


// // Create audio context

// function createAudioContext() {

//     if (!audioContext) {

//         audioContext = new (
//             window.AudioContext ||
//             window.webkitAudioContext
//         )();

//     }

// }


// // Play one reminder beep

// function playReminderBeep() {

//     createAudioContext();

//     const oscillator = audioContext.createOscillator();
//     const gainNode = audioContext.createGain();

//     oscillator.type = "sine";

//     oscillator.frequency.setValueAtTime(
//         800,
//         audioContext.currentTime
//     );

//     gainNode.gain.setValueAtTime(
//         0.2,
//         audioContext.currentTime
//     );

//     oscillator.connect(gainNode);
//     gainNode.connect(audioContext.destination);

//     oscillator.start();

//     oscillator.stop(
//         audioContext.currentTime + 0.4
//     );
// }


// // Start continuous reminder

// function startReminderSound(card) {

//     // Avoid starting two sounds for the same medicine

//     if (card.dataset.soundPlaying === "true") {
//         return;
//     }

//     createAudioContext();

//     if (audioContext.state === "suspended") {
//         audioContext.resume();
//     }

//     card.dataset.soundPlaying = "true";

//     // Play immediately

//     playReminderBeep();

//     // Repeat every 1 second

//     soundInterval = setInterval(function () {

//         if (card.dataset.soundPlaying === "true") {

//             playReminderBeep();

//         }

//     }, 1000);

// }


// // Stop reminder sound

// function stopReminderSound(card) {

//     card.dataset.soundPlaying = "false";

//     if (soundInterval !== null) {

//         clearInterval(soundInterval);

//         soundInterval = null;

//     }
// }


// // ==========================================
// // ADD MEDICINE
// // ==========================================

// addMedicineButton.addEventListener("click", function () {
//     addDoc(collection(db, "medicines"), {
//     name: medicineName.value,
//     dosage: dosage.value,
//     time: medicineTime.value,
//     compartment: compartment.value,
//     status: "pending",
//     createdAt: new Date()
// })
// .then(function(docRef) {

//     console.log(
//         "Medicine saved to Firebase:",
//         docRef.id
//     );

// })
// .catch(function(error) {

//     console.error(
//         "Error saving medicine:",
//         error
//     );

//     alert(
//         "Medicine could not be saved to Firebase."
//     );

// });
//     createAudioContext();
//     if (audioContext.state === "suspended") {
//         audioContext.resume();
//     }

//     // Check input

//     if (
//         medicineName.value === "" ||
//         dosage.value === "" ||
//         medicineTime.value === "" ||
//         compartment.value === ""
//     ) {

//         alert("Please fill all fields.");

//         return;
//     }


//     // Create medicine card

//     const card = document.createElement("div");

//     card.className = "medicine-card";


//     // Store medicine information

//     card.dataset.time = medicineTime.value;

//     card.dataset.status = "pending";

//     card.dataset.soundPlaying = "false";

//     card.dataset.reminderStarted = "false";

//     card.dataset.missedTimerStarted = "false";


//     // Create card

//     card.innerHTML = `

//         <div>

//             <h3>💊 ${medicineName.value}</h3>

//             <p>
//                 Dosage: ${dosage.value}
//             </p>

//             <p>
//                 Time: ${medicineTime.value}
//             </p>

//             <p>
//                 Compartment: ${compartment.value}
//             </p>

//         </div>


//         <div class="medicine-action">

//             <div class="status pending">
//                 ⏳ PENDING
//             </div>

//         </div>

//     `;


//     // Add card to dashboard

//     medicineList.appendChild(card);


//     // Clear form

//     medicineName.value = "";
//     dosage.value = "";
//     medicineTime.value = "";
//     compartment.value = "";


//     // Update dashboard

//     updateSummary();


//     alert("Medicine added successfully!");

// });


// // ==========================================
// // MUSIC REMINDER SYSTEM
// // ==========================================

// const reminderMusic = new Audio("reminder.mp3");

// reminderMusic.loop = true;
// reminderMusic.volume = 0.8;


// // Start reminder music
// function startReminderSound(card) {

//     if (card.dataset.soundPlaying === "true") {
//         return;
//     }

//     card.dataset.soundPlaying = "true";

//     reminderMusic.currentTime = 0;

//     reminderMusic.play()
//         .catch(function(error) {
//             console.log("Music could not start:", error);
//         });
// }


// // Stop reminder music
// function stopReminderSound(card)
//  {

//     card.dataset.soundPlaying = "false";

//     reminderMusic.pause();
//     reminderMusic.currentTime = 0;
// }


// // ==========================================
// // CHECK MEDICINE TIME
// // ==========================================

// function checkMedicineTime() {

//     const now = new Date();


//     const currentHour =
//         String(now.getHours()).padStart(2, "0");

//     const currentMinute =
//         String(now.getMinutes()).padStart(2, "0");


//     const currentTime =
//         currentHour + ":" + currentMinute;


//     const medicines =
//         document.querySelectorAll(".medicine-card");


//     medicines.forEach(function (card) {

//         const medicineTime =
//             card.dataset.time;

//         const status =
//             card.dataset.status;


//         // ----------------------------------
//         // MEDICINE TIME REACHED
//         // ----------------------------------

//         if (
//             currentTime === medicineTime &&
//             status === "pending" &&
//             card.dataset.reminderStarted === "false"
//         ) {

//             startReminder(card);

//         }

//     });


//     updateSummary();

// }


// // ==========================================
// // START REMINDER
// // ==========================================

// function startReminder(card) {

//     card.dataset.status = "reminder";

//     card.dataset.reminderStarted = "true";

//     card.dataset.missedTimerStarted = "true";


//     const action =
//         card.querySelector(".medicine-action");


//     action.innerHTML = `

//         <div class="status reminder">
//             🔔 TAKE NOW
//         </div>

//         <button class="open-button">
//             📦 SIMULATE BOX OPEN
//         </button>

//         <div class="reminder-message">
//             🔊 Reminder is playing...
//         </div>

//     `;


//     // Start sound

//     startReminderSound(card);


//     // Start missed-dose timer

//     setTimeout(function () {

//         // Only mark missed if the medicine
//         // has not already been taken.

//         if (
//             card.dataset.status === "reminder" ||
//             card.dataset.status === "opened"
//         ) {

//             markAsMissed(card);

//         }

//     }, MISSED_AFTER_MS);


//     // Show browser notification-style alert

//     alert(
//         "🔔 Medicine Reminder!\n\n" +
//         "It is time to take your medicine."
//     );

// }


// // ==========================================
// // SIMULATE BOX OPENING
// // ==========================================

// medicineList.addEventListener(
//     "click",
//     function (event) {


//         // Check whether the user clicked
//         // SIMULATE BOX OPEN

//         if (
//             event.target.classList.contains("open-button")
//         ) {

//             const card =
//                 event.target.closest(".medicine-card");


//             // Don't do anything if already taken

//             if (
//                 card.dataset.status === "taken"
//             ) {
//                 return;
//             }


//             // Stop reminder sound

//             stopReminderSound(card);


//             // Change status

//             card.dataset.status = "opened";


//             const action =
//                 card.querySelector(".medicine-action");


//             action.innerHTML = `

//                 <div class="status opened">
//                     📦 BOX OPENED
//                 </div>

//                 <p>
//                     Please take the medicine.
//                 </p>

//                 <button class="taken-button">
//                     ✓ MARK AS TAKEN
//                 </button>

//             `;


//             updateSummary();

//         }


//         // ==================================
//         // MARK AS TAKEN
//         // ==================================

//         if (
//             event.target.classList.contains("taken-button")
//         ) {

//             const card =
//                 event.target.closest(".medicine-card");


//             // Stop sound just in case

//             stopReminderSound(card);


//             // Change status

//             card.dataset.status = "taken";


//             const action =
//                 card.querySelector(".medicine-action");


//             action.innerHTML = `

//                 <div class="status taken">
//                     ✓ TAKEN
//                 </div>

//                 <p>
//                     Medicine taken successfully.
//                 </p>

//             `;


//             updateSummary();

//         }

//     }
// );


// // ==========================================
// // MARK AS MISSED
// // ==========================================

// function markAsMissed(card) {

//     // Stop reminder sound

//     stopReminderSound(card);


//     // Change medicine status

//     card.dataset.status = "missed";


//     // Get medicine information

//     const medicineName =
//         card.querySelector("h3").textContent
//         .replace("💊 ", "");

//     const medicineTime =
//         card.dataset.time;


//     // Update medicine card

//     const action =
//         card.querySelector(".medicine-action");

//     action.innerHTML = `

//         <div class="status missed">
//             ⚠ MISSED
//         </div>

//         <p>
//             Caregiver has been notified.
//         </p>

//     `;


//     // Create caregiver alert

//     createCaregiverAlert(
//         medicineName,
//         medicineTime
//     );


//     // Update summary

//     updateSummary();


//     // Show alert for testing

//     alert(
//         "🚨 CAREGIVER ALERT\n\n" +
//         medicineName +
//         " was missed."
//     );
// }

// function createCaregiverAlert(
//     medicineName,
//     medicineTime
// ) {

//     // Remove "No active alerts"

//     const noAlert =
//         caregiverAlerts.querySelector(".no-alert");

//     if (noAlert) {
//         noAlert.remove();
//     }

//     // Get current time

//     const alertTime =
//         new Date().toLocaleTimeString([], {
//             hour: "2-digit",
//             minute: "2-digit"
//         });

//     // Create alert box

//     const alertBox =
//         document.createElement("div");

//     alertBox.className =
//         "caregiver-alert";

//     alertBox.innerHTML = `

//         <strong>
//             🚨 MEDICINE MISSED
//         </strong>

//         <p>
//             💊 Medicine:
//             <strong>${medicineName}</strong>
//         </p>

//         <p>
//             🕐 Scheduled Time:
//             ${medicineTime}
//         </p>

//         <p>
//             ⚠️ Status:
//             <strong>MISSED</strong>
//         </p>

//         <p>
//             🕒 Alert Generated:
//             ${alertTime}
//         </p>

//         <p>
//             👤 Please check on the patient.
//         </p>

//     `;

//     // Add newest alert at the top

//     caregiverAlerts.prepend(alertBox);
// }
// // ==========================================
// // UPDATE SUMMARY
// // ==========================================

// function updateSummary() {

//     const medicines =
//         document.querySelectorAll(".medicine-card");


//     let taken = 0;

//     let pending = 0;

//     let missed = 0;


//     medicines.forEach(function (card) {

//         const status =
//             card.dataset.status;


//         if (status === "taken") {

//             taken++;

//         }

//         else if (
//             status === "pending" ||
//             status === "reminder" ||
//             status === "opened"
//         ) {

//             pending++;

//         }

//         else if (status === "missed") {

//             missed++;

//         }

//     });


//     totalDoses.textContent =
//         medicines.length;

//     takenDoses.textContent =
//         taken;

//     pendingDoses.textContent =
//         pending;

//     missedDoses.textContent =
//         missed;

// }


// // ==========================================
// // CHECK EVERY SECOND
// // ==========================================

// setInterval(
//     checkMedicineTime,
//     1000
// );
// loadMedicinesFromFirebase();






// ==========================================
// FIREBASE
// ==========================================

const caregiverAlerts =
    document.getElementById("caregiverAlerts");

const db = window.firebaseDB;

const {
    collection,
    addDoc,
    getDocs
} = window.firebaseFirestore;


// ==========================================
// DOM ELEMENTS
// ==========================================

const dateElement =
    document.getElementById("date");

const medicineName =
    document.getElementById("medicineName");

const dosage =
    document.getElementById("dosage");

const medicineTime =
    document.getElementById("medicineTime");

const compartment =
    document.getElementById("compartment");

const addMedicineButton =
    document.getElementById("addMedicine");

const medicineList =
    document.getElementById("medicineList");

const totalDoses =
    document.getElementById("totalDoses");

const takenDoses =
    document.getElementById("takenDoses");

const pendingDoses =
    document.getElementById("pendingDoses");

const missedDoses =
    document.getElementById("missedDoses");


// ==========================================
// SETTINGS
// ==========================================

// For testing:
// Medicine becomes MISSED after 60 seconds
// if the patient does not confirm it.

const MISSED_AFTER_MS = 60 * 1000;


// ==========================================
// DATE
// ==========================================

dateElement.textContent =
    new Date().toLocaleDateString();


// ==========================================
// MUSIC REMINDER SYSTEM
// ==========================================

// Make sure reminder.mp3 is inside the
// same "web" folder as index.html.

const reminderMusic =
    new Audio("reminder.mp3");

reminderMusic.loop = true;
reminderMusic.volume = 0.8;


// ==========================================
// START REMINDER SOUND
// ==========================================

function startReminderSound(card) {

    // Prevent duplicate sound
    if (card.dataset.soundPlaying === "true") {
        return;
    }

    card.dataset.soundPlaying = "true";

    reminderMusic.currentTime = 0;

    reminderMusic.play()
        .then(function () {

            console.log(
                "Reminder music started."
            );

        })
        .catch(function (error) {

            console.log(
                "Music could not start:",
                error
            );

        });
}


// ==========================================
// STOP REMINDER SOUND
// ==========================================

function stopReminderSound(card) {

    card.dataset.soundPlaying = "false";

    reminderMusic.pause();

    reminderMusic.currentTime = 0;
}


// ==========================================
// CREATE MEDICINE CARD
// ==========================================

function createMedicineCard(medicine) {

    const card =
        document.createElement("div");

    card.className =
        "medicine-card";


    // ------------------------------------------
    // Store medicine information
    // ------------------------------------------

    card.dataset.time =
        medicine.time;

    card.dataset.status =
        medicine.status || "pending";

    card.dataset.soundPlaying =
        "false";

    card.dataset.reminderStarted =
        "false";

    card.dataset.missedTimerStarted =
        "false";


    // Store Firebase document ID if available

    if (medicine.firebaseId) {

        card.dataset.firebaseId =
            medicine.firebaseId;

    }


    // ------------------------------------------
    // Create medicine card
    // ------------------------------------------

    card.innerHTML = `

        <div>

            <h3>💊 ${medicine.name}</h3>

            <p>
                Dosage: ${medicine.dosage}
            </p>

            <p>
                Time: ${medicine.time}
            </p>

            <p>
                Compartment: ${medicine.compartment}
            </p>

        </div>


        <div class="medicine-action">

            <div class="status pending">
                ⏳ PENDING
            </div>

        </div>

    `;


    // ------------------------------------------
    // Add card to dashboard
    // ------------------------------------------

    medicineList.appendChild(card);


    updateSummary();

    return card;
}


// ==========================================
// LOAD MEDICINES FROM FIREBASE
// ==========================================

async function loadMedicinesFromFirebase() {

    try {

        const querySnapshot =
            await getDocs(
                collection(db, "medicines")
            );


        querySnapshot.forEach(function (doc) {

            const medicine =
                doc.data();


            console.log(
                "Medicine loaded from Firebase:",
                medicine
            );


            // Add Firebase document ID

            medicine.firebaseId =
                doc.id;


            // Create card

            createMedicineCard(
                medicine
            );

        });


        updateSummary();


    } catch (error) {

        console.error(
            "Error loading medicines:",
            error
        );

    }
}


// ==========================================
// ADD MEDICINE
// ==========================================

addMedicineButton.addEventListener(
    "click",
    async function () {

        // --------------------------------------
        // CHECK INPUT FIRST
        // --------------------------------------

        if (
            medicineName.value.trim() === "" ||
            dosage.value.trim() === "" ||
            medicineTime.value === "" ||
            compartment.value.trim() === ""
        ) {

            alert(
                "Please fill all fields."
            );

            return;
        }


        // --------------------------------------
        // Create medicine object
        // --------------------------------------

        const medicine = {

            name:
                medicineName.value.trim(),

            dosage:
                dosage.value.trim(),

            time:
                medicineTime.value,

            compartment:
                compartment.value.trim(),

            status:
                "pending",

            createdAt:
                new Date()

        };


        // --------------------------------------
        // SAVE TO FIREBASE
        // --------------------------------------

        try {

            const docRef =
                await addDoc(
                    collection(db, "medicines"),
                    medicine
                );


            console.log(
                "Medicine saved to Firebase:",
                docRef.id
            );


            // Add Firebase ID

            medicine.firebaseId =
                docRef.id;


            // ----------------------------------
            // Create medicine card
            // ----------------------------------

            createMedicineCard(
                medicine
            );


            // ----------------------------------
            // Clear form
            // ----------------------------------

            medicineName.value = "";

            dosage.value = "";

            medicineTime.value = "";

            compartment.value = "";


            // ----------------------------------
            // Update summary
            // ----------------------------------

            updateSummary();


            alert(
                "Medicine added successfully!"
            );


        } catch (error) {

            console.error(
                "Error saving medicine:",
                error
            );


            alert(
                "Medicine could not be saved to Firebase."
            );

        }

    }
);


// ==========================================
// CHECK MEDICINE TIME
// ==========================================

function checkMedicineTime() {

    const now =
        new Date();


    const currentHour =
        String(
            now.getHours()
        ).padStart(2, "0");


    const currentMinute =
        String(
            now.getMinutes()
        ).padStart(2, "0");


    const currentTime =
        currentHour +
        ":" +
        currentMinute;


    const medicines =
        document.querySelectorAll(
            ".medicine-card"
        );


    medicines.forEach(
        function (card) {

            const medicineTime =
                card.dataset.time;


            const status =
                card.dataset.status;


            // ----------------------------------
            // MEDICINE TIME REACHED
            // ----------------------------------

            if (
                currentTime === medicineTime &&
                status === "pending" &&
                card.dataset.reminderStarted === "false"
            ) {

                startReminder(card);

            }

        }
    );


    updateSummary();
}


// ==========================================
// START REMINDER
// ==========================================

function startReminder(card) {

    card.dataset.status =
        "reminder";

    card.dataset.reminderStarted =
        "true";

    card.dataset.missedTimerStarted =
        "true";


    const action =
        card.querySelector(
            ".medicine-action"
        );


    // ------------------------------------------
    // Change card UI
    // ------------------------------------------

    action.innerHTML = `

        <div class="status reminder">
            🔔 TAKE NOW
        </div>

        <button class="open-button">
            📦 SIMULATE BOX OPEN
        </button>

        <div class="reminder-message">
            🔊 Reminder is playing...
        </div>

    `;


    // ------------------------------------------
    // Start music
    // ------------------------------------------

    startReminderSound(card);


    // ------------------------------------------
    // Start missed-dose timer
    // ------------------------------------------

    setTimeout(
        function () {

            // Only mark as missed if medicine
            // was not taken.

            if (
                card.dataset.status === "reminder" ||
                card.dataset.status === "opened"
            ) {

                markAsMissed(card);

            }

        },
        MISSED_AFTER_MS
    );


    // ------------------------------------------
    // Browser alert
    // ------------------------------------------

    alert(
        "🔔 Medicine Reminder!\n\n" +
        "It is time to take your medicine."
    );
}


// ==========================================
// BOX OPENING + MARK AS TAKEN
// ==========================================

medicineList.addEventListener(
    "click",
    function (event) {

        // ======================================
        // SIMULATE BOX OPEN
        // ======================================

        if (
            event.target.classList.contains(
                "open-button"
            )
        ) {

            const card =
                event.target.closest(
                    ".medicine-card"
                );


            if (!card) {
                return;
            }


            // Don't do anything if already taken

            if (
                card.dataset.status === "taken"
            ) {

                return;

            }


            // Stop reminder music

            stopReminderSound(card);


            // Change status

            card.dataset.status =
                "opened";


            const action =
                card.querySelector(
                    ".medicine-action"
                );


            action.innerHTML = `

                <div class="status opened">
                    📦 BOX OPENED
                </div>

                <p>
                    Please take the medicine.
                </p>

                <button class="taken-button">
                    ✓ MARK AS TAKEN
                </button>

            `;


            updateSummary();

        }


        // ======================================
        // MARK AS TAKEN
        // ======================================

        if (
            event.target.classList.contains(
                "taken-button"
            )
        ) {

            const card =
                event.target.closest(
                    ".medicine-card"
                );


            if (!card) {
                return;
            }


            // Stop music just in case

            stopReminderSound(card);


            // Change status

            card.dataset.status =
                "taken";


            const action =
                card.querySelector(
                    ".medicine-action"
                );


            action.innerHTML = `

                <div class="status taken">
                    ✓ TAKEN
                </div>

                <p>
                    Medicine taken successfully.
                </p>

            `;


            updateSummary();

        }

    }
);


// ==========================================
// MARK AS MISSED
// ==========================================

function markAsMissed(card) {

    // ------------------------------------------
    // Stop reminder music
    // ------------------------------------------

    stopReminderSound(card);


    // ------------------------------------------
    // Change status
    // ------------------------------------------

    card.dataset.status =
        "missed";


    // ------------------------------------------
    // Get medicine information
    // ------------------------------------------

    const medicineName =
        card.querySelector("h3")
            .textContent
            .replace("💊 ", "");


    const medicineTime =
        card.dataset.time;


    // ------------------------------------------
    // Update medicine card
    // ------------------------------------------

    const action =
        card.querySelector(
            ".medicine-action"
        );


    action.innerHTML = `

        <div class="status missed">
            ⚠ MISSED
        </div>

        <p>
            Caregiver has been notified.
        </p>

    `;


    // ------------------------------------------
    // Create caregiver alert
    // ------------------------------------------

    createCaregiverAlert(
        medicineName,
        medicineTime
    );


    // ------------------------------------------
    // Update summary
    // ------------------------------------------

    updateSummary();


    // ------------------------------------------
    // Show testing alert
    // ------------------------------------------

    alert(
        "🚨 CAREGIVER ALERT\n\n" +
        medicineName +
        " was missed."
    );
}


// ==========================================
// CREATE CAREGIVER ALERT
// ==========================================

function createCaregiverAlert(
    medicineName,
    medicineTime
) {

    // ------------------------------------------
    // Remove "No active alerts"
    // ------------------------------------------

    const noAlert =
        caregiverAlerts.querySelector(
            ".no-alert"
        );


    if (noAlert) {

        noAlert.remove();

    }


    // ------------------------------------------
    // Get current time
    // ------------------------------------------

    const alertTime =
        new Date().toLocaleTimeString(
            [],
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );


    // ------------------------------------------
    // Create alert box
    // ------------------------------------------

    const alertBox =
        document.createElement("div");


    alertBox.className =
        "caregiver-alert";


    alertBox.innerHTML = `

        <strong>
            🚨 MEDICINE MISSED
        </strong>

        <p>
            💊 Medicine:
            <strong>${medicineName}</strong>
        </p>

        <p>
            🕐 Scheduled Time:
            ${medicineTime}
        </p>

        <p>
            ⚠️ Status:
            <strong>MISSED</strong>
        </p>

        <p>
            🕒 Alert Generated:
            ${alertTime}
        </p>

        <p>
            👤 Please check on the patient.
        </p>

    `;


    // ------------------------------------------
    // Add newest alert at top
    // ------------------------------------------

    caregiverAlerts.prepend(
        alertBox
    );
}


// ==========================================
// UPDATE SUMMARY
// ==========================================

function updateSummary() {

    const medicines =
        document.querySelectorAll(
            ".medicine-card"
        );


    let taken = 0;

    let pending = 0;

    let missed = 0;


    medicines.forEach(
        function (card) {

            const status =
                card.dataset.status;


            // ----------------------------------
            // TAKEN
            // ----------------------------------

            if (
                status === "taken"
            ) {

                taken++;

            }


            // ----------------------------------
            // PENDING
            // ----------------------------------

            else if (
                status === "pending" ||
                status === "reminder" ||
                status === "opened"
            ) {

                pending++;

            }


            // ----------------------------------
            // MISSED
            // ----------------------------------

            else if (
                status === "missed"
            ) {

                missed++;

            }

        }
    );


    // ------------------------------------------
    // Update dashboard
    // ------------------------------------------

    totalDoses.textContent =
        medicines.length;


    takenDoses.textContent =
        taken;


    pendingDoses.textContent =
        pending;


    missedDoses.textContent =
        missed;
}


// ==========================================
// CHECK EVERY SECOND
// ==========================================

setInterval(
    checkMedicineTime,
    1000
);


// ==========================================
// LOAD FIREBASE MEDICINES
// ==========================================

loadMedicinesFromFirebase();