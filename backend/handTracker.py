from flask import Flask, Response, render_template
from flask_cors import CORS
import cv2
import mediapipe as mp
import time

app = Flask(__name__)
CORS(app)

# Initialize MediaPipe Hands
mpHands = mp.solutions.hands
hands = mpHands.Hands(max_num_hands=1, min_detection_confidence=0.7)
mpDraw = mp.solutions.drawing_utils

tipIds = [4, 8, 12, 16, 20]

def generate_frames():
    cap = cv2.VideoCapture(0)
    
    while True:
        success, img = cap.read()
        if not success:
            break
            
        # Flip and process image
        img = cv2.flip(img, 1)
        imgRGB = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        results = hands.process(imgRGB)

        
        # Gesture detection logic
        if results.multi_hand_landmarks:
            for handLms in results.multi_hand_landmarks:
                lmList = []
                for id, lm in enumerate(handLms.landmark):
                    h, w, c = img.shape
                    cx, cy = int(lm.x * w), int(lm.y * h)
                    lmList.append([id, cx, cy])
                
                mpDraw.draw_landmarks(img, handLms, mpHands.HAND_CONNECTIONS)
                
                if len(lmList) == 21:
                    fingers = []
                    
                    # Thumb
                    if lmList[tipIds[0]][1] < lmList[tipIds[0] - 2][1]:
                        fingers.append(1)
                    else:
                        fingers.append(0)
                    
                    # Other fingers
                    for tip in range(1, 5):
                        if lmList[tipIds[tip]][2] < lmList[tipIds[tip] - 2][2]:
                            fingers.append(1)
                        else:
                            fingers.append(0)
                    
                    gesture = "Unknown"
                    
                    # Your gesture logic
                    if fingers == [0, 0, 0, 0, 0]:
                        gesture = "Fist"
                    elif fingers == [1, 1, 1, 1, 1]:
                        gesture = "Hello"
                    elif fingers[1] == 1 and fingers[2] == 1 and fingers[0] == 0 and fingers[3] == 0 and fingers[4] == 0:
                        gesture = "Peace"

                    
                    cv2.putText(img, gesture, (40, 80), cv2.FONT_HERSHEY_SIMPLEX, 2, (255, 255, 255), 3)
        
        # Encode frame as JPEG
        ret, buffer = cv2.imencode('.jpg', img)
        frame = buffer.tobytes()
        
        # Yield frame in multipart format for MJPEG stream
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')

@app.route('/video')
def video_feed():
    return Response(generate_frames(),
                    mimetype='multipart/x-mixed-replace; boundary=frame')



if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
