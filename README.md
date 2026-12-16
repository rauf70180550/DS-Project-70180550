Air Passenger Desk 

An interactive airport passenger service and boarding management web application built using core Data Structures and Algorithms (DSA) concepts.

👥 Group Members


Abdul Rauf    70180550

Yameen Shah    70176759

📖 Project Overview

At a busy airport service desk, passengers of different ticket classes arrive continuously and must be organized, searched, boarded, or removed efficiently. Air Passenger Desk solves this problem by routing passengers into dedicated data structures based on their travel class, boarding VIP passengers first, tracking boarded passengers for instant undo operations, and visualizing cabin load on an interactive 3D aircraft canvas.

🧠 Data Structures & Algorithms Used

Priority Queue

Stores First Class (rank = 1) and Business Class (rank = 2) passengers so higher-priority tiers are always served before Economy.



FIFO Queue (Economy Queue)

Stores Economy Class (rank = 3) passengers in standard First-In, First-Out order. Served only after the Priority Queue is empty.



LIFO Stack (Served Stack)

Stores passengers who have already boarded the aircraft. The most recently boarded passenger stays at TOP, enabling instant Undo Last Boarding.



Linear Search

Scans across the Priority Queue, Economy Queue, and Served Stack to locate passengers by Name, Boarding No, Passport No, Ticket ID, or Flight.



✨ Key Features

Interactive 3D Aircraft Telemetry: Custom HTML5 Canvas 3D wireframe Boeing 777-300ER with drag-to-rotate controls, camera presets (Auto-Orbit, Top Radar, Side Profile), animated boarding orbs, and cabin windows that light up as passengers board.

Smart Check-In & Input Validation: Real-time regex validation for Full Name (alphabets only), Boarding Number & Flight (alphanumeric), and Passport Number (digits only).

Preloaded Sample Data: Comes pre-populated with sample passengers across First, Business, and Economy classes (T-1001 to T-1008) for immediate testing.

Instant Boarding & Undo: Call the next passenger in priority order (dequeue + push) or undo the last boarding action (pop back to the front of their original queue).

Passenger Search & Deletion: Live search across all queues/stacks and quick removal by Ticket/Passport number or card delete button (✕).

Live Operation Log: Records every DSA operation (enqueue, dequeue, push, pop, delete) with Big-O complexity indicators.

🚀 How to Run the Project

No external libraries, compilers, or installations are required—everything runs directly in any modern web browser:

Clone or Download this repository:

git clone https://github.com/<your-username>/DSA-Project-70180550.git


(Or click Code → Download ZIP on GitHub and extract it.)

Open the project folder and double-click DS project Passenger Desk.html (or right-click → Open with → Chrome / Edge / Firefox).

Use the dashboard to check in new passengers, click Call next passenger → to board them onto the 3D plane, test Undo last (pop), or search/delete passengers.

🎥 Demo Video

Demo Video is also uploaded in this repository.
