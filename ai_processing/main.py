import time
import os
import sys

def main():
    print("AI Processing Service Starting...")
    while True:
        print("AI Service Heartbeat: Scanned 0 cameras.")
        time.sleep(10)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("AI Service Stopping...")
        sys.exit(0)
