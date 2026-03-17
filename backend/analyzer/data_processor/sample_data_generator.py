import pandas as pd
import random
import numpy as np
NAMES_FRONT = ["John", "Jane", "Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace", "Hank",  "Isabel", "Jack", "Karen", "Leo", "Mona", "Nina", "Oscar", "Paul", "Quincy", "Rachel", "Steve", "Tina", "Uma", "Victor", "Wendy", "Xander", "Yvonne", "Zack"]
NAMES_BACK = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Hill"]
SUBJECTS = ["Science", "Math", "Social", "AI", "English", "Hindi"]
all_names = [
    f"{front} {back}"
    for front in NAMES_FRONT
    for back in NAMES_BACK
]

def generate_random_data(num_rows,grade,fileName="StudentData1.csv"):
    random.shuffle(all_names)
    if num_rows > len(all_names):
        raise ValueError(f"num_rows should be less than or equal to {len(all_names)}")
    data = []
    for Roll_no in range(1,num_rows+1):
        section = random.choice(list("ABCDEFGH"))
        name = all_names[Roll_no-1]
        for SUBJECT in SUBJECTS:
            marks  =  np.clip(random.randint(0,100) + random.choice([0,0.25,0.5,0.75]),0,100)
            data.append({"RollNo":Roll_no,
                         "Name":name,
                         "Exam":SUBJECT,
                         "Marks":marks,
                         "Class":f"{grade}{section}"})
    pd.DataFrame(data).to_csv(fileName,index=False)
if __name__ == "__main__":
    generate_random_data(500,10)
    generate_random_data(720,9,"StudentData2.csv")
    generate_random_data(600,12,"StudentData3.csv")
    generate_random_data(300,2,"StudentData4.csv")
    generate_random_data(500,10,"StudentData5.csv")
