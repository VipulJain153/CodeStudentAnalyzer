from django.http import JsonResponse,FileResponse
from django.views.decorators.csrf import csrf_exempt
import pandas as pd
from django.shortcuts import render
import json
from analyzer.data_processor.complier import DataProfiler
import os
import shutil

def delete_path(path):
    if os.path.isfile(path):
        os.remove(path)

    elif os.path.isdir(path):
        shutil.rmtree(path)
@csrf_exempt
def form(request):
    if request.method == 'POST':
        print("REQUEST")
        if 'file' not in request.FILES:
            return JsonResponse({"error": "No file uploaded"}, status=400)

        uploaded_file = request.FILES['file']        
        # Initialize DataProfiler with the uploaded file
        profiler = DataProfiler(pd.read_csv(uploaded_file))
        zip_path = "StudentDataAnalysis.zip"

        if os.path.exists(zip_path):
            os.remove(zip_path)
        profiler.packFiles()
        for path in ["Performance", "Class", "Exam", "PivotedAnalyzedData.csv", "AnalyzedReport.html", "BaseDir"]:
            delete_path(path)
        return FileResponse(open(zip_path, 'rb'), as_attachment=True, filename=zip_path)

    return render(request, 'analyzer/index.html', {"data": json.dumps({"message": "Send a POST request with a file to see the response"})})