"""
script to convert original sign language videos into skeleton avatars

this script requires openCV and mediapipe to be installed/imported, and is
developed and tested using python v3.11, openCV v4.13, and mediapipe v0.10.9

to install openCV and mediapipe, run the following in your terminal:
Windows:
    py -3.11 -m pip install -r requirements.txt
Mac:
    python3.11 -m pip install -r requirements.txt

if you encounter issues, please ensure that you're using the versions above

guides/docs used:
https://opencv.org/reading-and-writing-videos-using-opencv/
https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html
https://github.com/google-ai-edge/mediapipe/blob/master/docs/solutions/holistic.md
https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/python/solutions/drawing_utils.py?ref=assemblyai.com

to run script, make sure all inputs are .mp4 files located in a folder
named "inputs" at the same level of this script, then run the following:
Windows:
    py -3.11 avatar_script.py
Mac:
    python3.11 avatar_script.py

processed output videos will be placed in a "outputs" folder

"""

import cv2              # for video writing and drawing frames
import mediapipe as mp  # for pose/hand/face detection
import os               # to handle bulk inputs

mp_drawing = mp.solutions.drawing_utils # drawing utilities
mp_holistic = mp.solutions.holistic # holistic model utilities

POSE_COLOUR=(239, 212, 178)
RIGHT_HAND_COLOUR=(174, 101, 40)
LEFT_HAND_COLOUR=(140, 47, 79)
FRAME_COLOUR=(255, 255, 255)

# function to filter out unwanted pose landmarks
def to_keep(landmark):
    return (
        landmark > 10 and            # remove face landmarks (0-10)
        not (17 <= landmark <= 22)   # remove finger landmarks (17-22)
    )

# function to draw skeleton
def draw(canvas, landmarks, connections, colour):

    # filter pose connections
    if connections == mp_holistic.POSE_CONNECTIONS:
        connections = [
            (a, b) for (a, b) in connections
            if to_keep(a) and to_keep(b)
        ]

    mp_drawing.draw_landmarks(
        canvas,
        landmarks,
        connections,
        landmark_drawing_spec=None,
        connection_drawing_spec=mp_drawing.DrawingSpec(
            color=colour,
            thickness=4
        )
    )

os.makedirs("outputs", exist_ok=True)

for video in os.listdir("inputs"):
    if not video.lower().endswith(".webm"):
        continue

    input_path = os.path.join("inputs", video)
    output_path = os.path.join("outputs", video)

    print(f"processing {input_path}")

    cap = cv2.VideoCapture(input_path) # create VideoCapture object to capture frames

    if not cap.isOpened():
        print(f"error finding/opening {input_path}")
        exit()

    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    fps = cap.get(cv2.CAP_PROP_FPS)
    if fps == 0:
        fps = 30

    out = cv2.VideoWriter( # create VideoWriter object to write frames
        output_path,
        cv2.VideoWriter_fourcc(*'vp90'),  # encode video as webm
        fps,
        (width, height)
    )

    # variables used for fallback to draw last position if hand no longer detected
    last_left_hand = None
    last_right_hand = None
    last_pose = None
    last_face = None
    left_hand_missing = 0
    right_hand_missing = 0
    pose_missing = 0
    face_missing = 0
    MAX_MISSING = 3  # number of frames a part has to be missing to drop it

    with mp_holistic.Holistic( # create a Holistic model
        static_image_mode=False,
        model_complexity=2,
        min_detection_confidence=0.7,
        min_tracking_confidence=0.7
    ) as holistic:

        while cap.isOpened():
            ret, frame = cap.read() # read the next frame
            if not ret:
                break

            image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = holistic.process(image) # detect landmarks in the frame

            # update previous positions for fallback
            if results.left_hand_landmarks:
                last_left_hand = results.left_hand_landmarks
                left_hand_missing = 0
            else:
                left_hand_missing += 1

            if results.right_hand_landmarks:
                last_right_hand = results.right_hand_landmarks
                right_hand_missing = 0
            else:
                right_hand_missing += 1

            if results.pose_landmarks:
                last_pose = results.pose_landmarks
                pose_missing = 0
            else:
                pose_missing += 1

            if results.face_landmarks:
                last_face = results.face_landmarks
                face_missing = 0
            else:
                face_missing += 1

            canvas = frame.copy()
            canvas[:] = FRAME_COLOUR # make a blank canvas

            if last_pose and pose_missing < MAX_MISSING:
                draw(canvas, last_pose, mp_holistic.POSE_CONNECTIONS, POSE_COLOUR)

            if last_left_hand and left_hand_missing < MAX_MISSING:
                draw(canvas, last_left_hand, mp_holistic.HAND_CONNECTIONS, LEFT_HAND_COLOUR)

            if last_right_hand and right_hand_missing < MAX_MISSING:
                draw(canvas, last_right_hand, mp_holistic.HAND_CONNECTIONS, RIGHT_HAND_COLOUR)

            if last_face and face_missing < MAX_MISSING:
                draw(canvas, last_face, mp_holistic.FACEMESH_CONTOURS, POSE_COLOUR)

            out.write(canvas) # write the frame to the output vid

    cap.release()
    out.release()
    print(f"finished processing {output_path}")