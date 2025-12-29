import os
import firebase_admin
from firebase_admin import credentials, messaging
from django.conf import settings

# Initialize Firebase
# Expects a JSON file in the project root or BASE_DIR
FIREBASE_CREDS_PATH = os.path.join(settings.BASE_DIR, 'firebase-credentials.json')

if os.path.exists(FIREBASE_CREDS_PATH):
    cred = credentials.Certificate(FIREBASE_CREDS_PATH)
    firebase_admin.initialize_app(cred)
    FIREBASE_READY = True
else:
    FIREBASE_READY = False
    print("Warning: Firebase credentials not found. Notifications disabled.")

def send_push_notification(token, title, body, data=None):
    if not FIREBASE_READY:
        return

    message = messaging.Message(
        notification=messaging.Notification(
            title=title,
            body=body,
        ),
        data=data or {},
        token=token,
    )

    try:
        response = messaging.send(message)
        print(f'Successfully sent message: {response}')
    except Exception as e:
        print(f'Error sending FCM message: {e}')

def notify_alert(alert):
    """
    Sends notification for a specific alert.
    In a real app, you'd fetch the user's FCM token from the database.
    """
    # Mock token for demonstration
    mock_token = "MOCK_DEVICE_TOKEN"
    
    title = f"New Alert: {alert.type}"
    body = f"Camera {alert.camera.name} detected activity at {alert.timestamp.strftime('%H:%M')}"
    
    send_push_notification(mock_token, title, body, data={"alert_id": str(alert.id)})
