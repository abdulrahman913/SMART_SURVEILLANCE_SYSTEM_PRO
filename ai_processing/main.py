import time
import sys
import logging
import os
import requests
import random
from ultralytics import YOLO

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

BACKEND_URL = os.getenv("BACKEND_URL", "http://backend:8000/api")
USERNAME = os.getenv("AI_USER", "admin") # Should use a service account in prod
PASSWORD = os.getenv("AI_PASSWORD", "admin")

token = None

def login():
    global token
    try:
        response = requests.post(f"{BACKEND_URL}/token/", json={"username": USERNAME, "password": PASSWORD})
        if response.status_code == 200:
            token = response.json().get("access")
            logging.info("Successfully logged in to backend.")
            return True
        else:
            logging.error(f"Login failed: {response.text}")
            return False
    except Exception as e:
        logging.error(f"Connection error during login: {e}")
        return False

def send_alert(alert_data):
    global token
    if not token:
        if not login():
            return

    headers = {"Authorization": f"Bearer {token}"}
    try:
        response = requests.post(f"{BACKEND_URL}/alerts/", json=alert_data, headers=headers)
        if response.status_code == 201:
            logging.info(f"Alert sent: {alert_data['type']}")
        elif response.status_code == 401:
            logging.info("Token expired, refreshing...")
            if login():
                send_alert(alert_data) # Retry
        else:
            logging.error(f"Failed to send alert: {response.text}")
    except Exception as e:
        logging.error(f"Error sending alert: {e}")

def get_cameras():
    global token
    if not token:
        if not login():
            return []
    
    headers = {"Authorization": f"Bearer {token}"}
    try:
        response = requests.get(f"{BACKEND_URL}/cameras/", headers=headers)
        if response.status_code == 200:
            return response.json()
        return []
    except Exception as e:
        logging.error(f"Error fetching cameras: {e}")
        return []

def main():
    logging.info("AI Processing Service Starting...")
    
    # Wait for backend to be ready
    time.sleep(20)
    
    try:
        logging.info("Loading YOLOv8 model...")
        model = YOLO("yolov8n.pt") 
        logging.info("YOLOv8 model loaded successfully.")
        
        while True:
            cameras = get_cameras()
            if not cameras:
                logging.warning("No cameras found in backend. Waiting...")
                time.sleep(10)
                continue

            # Simulation: Detect various events for each camera
            events = [
                {"type": "Person Detected", "severity": "medium", "details": "Subject in lobby floor"},
                {"type": "Unauthorized Entry", "severity": "high", "details": "Back alley door opened"},
                {"type": "Motion Detected", "severity": "low", "details": "Parking lot movement"},
            ]
            
            for camera in cameras:
                event = random.choice(events)
                alert = {
                    "camera": camera["id"],
                    "type": event["type"],
                    "severity": event["severity"],
                    "description": event["details"]
                }
                send_alert(alert)
                time.sleep(5)
            
            logging.info(f"AI Service heartbeat: Processed {len(cameras)} cameras.")
            time.sleep(60)
            
    except Exception as e:
        logging.error(f"Error in AI Service: {e}")
        sys.exit(1)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        logging.info("AI Service Stopping...")
        sys.exit(0)
