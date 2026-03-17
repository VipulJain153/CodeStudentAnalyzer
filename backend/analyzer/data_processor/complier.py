import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import ydata_profiling.profile_report as pr
import os
import shutil

class DataProfiler:
    def __init__(self, data):
        self.data = data
        self.pivoted_df = pd.pivot(self.data,index=["RollNo","Name","Class"],columns=["Exam"],values=["Marks"])
        self.pivoted_df["Total"] = self.pivoted_df["Marks"].sum(axis=1)
        self.pivoted_df["Rank"] = self.pivoted_df["Total"].rank(ascending=False,method="min")
        self.pivoted_df.sort_values(by=["Rank"],axis=0,inplace=True)
        self.PerformanceClassifier()
        self.GroupingData()
        self.pivoted_df.to_csv("PivotedAnalyzedData.csv")
        self.createProfilingReport(self.pivoted_df,"AnalyzedReport")

    @staticmethod
    def createProfilingReport(df,title,path="."):
        report  = pr.ProfileReport(df,explorative=True,title=title)
        report.to_file(f'{path+"/"}{title}.html')

    def GroupingData(self):
        paths=["Performance","Class", "Exam"]
        grouped_by_performance = self.pivoted_df.groupby(paths[0])
        stacked = self.pivoted_df["Marks"].stack().reset_index()
        grouped_by_exam = stacked.groupby(paths[2])
        grouped_by_class = self.pivoted_df.groupby(paths[1])
        for path in paths:
            os.makedirs(path, exist_ok=True)
        for path,File in zip(paths,[grouped_by_performance,grouped_by_class,grouped_by_exam]):
            Files = [group.to_csv(f"{path}/{groupname}_DATA.csv") for groupname,group in File]
            ProFiles = [self.createProfilingReport(group,groupname,path) for groupname,group in File]


    def PerformanceClassifier(self):
        rolled = self.pivoted_df["Marks"].T.rolling(window=2).mean().T
        rolled["AI"] = rolled["AI"].fillna(self.pivoted_df["Marks"]["AI"])
        performance= []
        GrowthRate = []
        for k in range(len(rolled)):
            dataPT = rolled.iloc[k]
            growth=[]
            n = len(dataPT)
            for m,i in enumerate(dataPT):
                for j in dataPT[m+1:]:
                    if i>j:
                        growth.append(-1)
                    elif i==j:
                        growth.append(0)
                    else:
                        growth.append(1)
            match (np.sum(growth)):
                case n if n>0:
                    performance.append("Growing")
                case n if n<0:
                    performance.append("Downfall")
                case _:
                    performance.append("Stagnant")
            GrowthRate.append(f'{np.round((np.sum(growth)/len(growth) * 100),2)}%')
        self.pivoted_df["Performance"] = performance
        self.pivoted_df["GrowthRate"] = GrowthRate
    
    @staticmethod
    def packFiles():
        os.makedirs("BaseDir",exist_ok=True)
        for i in ["Performance", "Class", "Exam", "PivotedAnalyzedData.csv", "AnalyzedReport.html"]:
            shutil.move(i,"BaseDir")
        shutil.make_archive("StudentDataAnalysis", "zip", "BaseDir")

if __name__ == "__main__":
    profiler = DataProfiler(pd.read_csv("./data/StudentData1.csv"))
    profiler.packFiles()