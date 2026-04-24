# Building Digital Twin

## 🏢 About the Project

**Building Digital Twin** is a modern, real-time web application designed to monitor and manage IoT sensor data across different rooms and floors of a building. This project serves as a comprehensive "Digital Twin," allowing facility managers to:
- Monitor live data from various sensors (Temperature, Humidity, CO₂, Occupancy, Lighting, Energy).
- Receive automated, real-time alerts when sensor values cross predefined safe thresholds.
- Visualize historical data with interactive charts.
- Check room availability and HVAC pressure status across the entire facility.

## 🛠️ Technologies Used

The project is split into a reliable REST API and a dynamic frontend, all orchestrated with Docker.

**Frontend:**
- **React & Vite**: Fast and modern UI development.
- **TailwindCSS**: Utility-first styling for a sleek, responsive design.
- **Recharts**: Interactive charts for historical data.
- **Lucide React**: Beautiful and consistent iconography.

**Backend:**
- **Vert.x (Java 17)**: High-performance, reactive backend framework handling REST APIs and WebSocket connections.
- **JDBC & Agroal**: Efficient database connection pooling.
- **PostgreSQL**: Relational database to store buildings, rooms, sensors, readings, and alerts.
- **JWT & BCrypt**: Secure authentication and password hashing.

**Infrastructure:**
- **Docker & Docker Compose**: Seamless containerization and orchestration.

---

## 🚀 How to Launch the Project

You can run this project either using Docker (recommended) or manually on your local machine.

### Option 1: Running with Docker (Recommended)

This is the easiest way to get everything running in a single command. It will spin up the PostgreSQL database, the Vert.x backend, and the React frontend.

1. **Ensure Docker and Docker Compose are installed** on your machine.
2. Open a terminal and navigate to the project root (`Myapp` folder).
3. Run the following command:
   ```bash
   docker compose up --build -d
   ```
4. **Access the application**:
   - Frontend (Web App): [http://localhost:5173](http://localhost:5173) (or `http://localhost` if mapped to port 80 depending on your Docker setup).
   - Backend API: `http://localhost:8888`
   - Database: `localhost:5432` (User: `postgres`, Password: `admin`, DB: `buildingtwin`)

To stop the containers:
```bash
docker compose down
```

---

### Option 2: Running without Docker (Manual Setup)

If you prefer to run the components locally for development, follow these steps.

#### 1. Database (PostgreSQL)
1. Install PostgreSQL 17 on your machine.
2. Create a database named `buildingtwin`.
3. Execute the SQL script located at `sql/init_db.sql` to create the tables and insert the demo data.

#### 2. Backend (Vert.x)
1. Ensure you have **Java 17** and **Maven** installed.
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Export the database environment variables so the backend can connect to your local PostgreSQL:
   ```bash
   export DB_HOST=localhost
   export DB_PORT=5432
   export DB_NAME=buildingtwin
   export DB_USER=your_postgres_user
   export DB_PASSWORD=your_postgres_password
   ```
4. Build the application:
   ```bash
   mvn clean package -DskipTests
   ```
5. Run the generated fat JAR:
   ```bash
   java -jar target/building-digital-twin-1.0.0-SNAPSHOT-fat.jar
   ```
   *The backend will start on `http://localhost:8888`.*

#### 3. Frontend (React)
1. Ensure you have **Node.js** (v18+) installed.
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will be available at `http://localhost:5173`.*

---

## 📡 Simulating a Sensor Reading

Once the backend and database are running, you can simulate an IoT sensor pushing new data using `curl`.

For example, to simulate an abnormally high temperature in Conference Room 204:

```bash
curl -X POST http://localhost:8888/sensor/reading \
-H "Content-Type: application/json" \
-d '{"sensor_id": 1, "value": 27.5}'
```

If the value exceeds the sensor's maximum threshold (e.g., 26.0 °C), the backend will instantly record a **critical alert** and broadcast it via WebSocket to instantly update the React dashboard!
