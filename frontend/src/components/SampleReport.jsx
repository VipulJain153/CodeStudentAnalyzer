import "../css/SampleReport.css"

const SampleReport = () => {
  return (
    <div className="sample-csv-wrapper" id="Sample">
        <h2><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
  <path fillRule="evenodd" d="M1.5 5.625c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v12.75c0 1.035-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 18.375V5.625ZM21 9.375A.375.375 0 0 0 20.625 9h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5a.375.375 0 0 0 .375-.375v-1.5Zm0 3.75a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5a.375.375 0 0 0 .375-.375v-1.5Zm0 3.75a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5a.375.375 0 0 0 .375-.375v-1.5ZM10.875 18.75a.375.375 0 0 0 .375-.375v-1.5a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375h7.5ZM3.375 15h7.5a.375.375 0 0 0 .375-.375v-1.5a.375.375 0 0 0-.375-.375h-7.5a.375.375 0 0 0-.375.375v1.5c0 .207.168.375.375.375Zm0-3.75h7.5a.375.375 0 0 0 .375-.375v-1.5A.375.375 0 0 0 10.875 9h-7.5A.375.375 0 0 0 3 9.375v1.5c0 .207.168.375.375.375Z" clipRule="evenodd" />
</svg>

Sample Data File</h2>
      <table>
    <thead>
        <tr>
        <th>RollNo</th>
        <th>Name</th>
        <th>Exam</th>
        <th>Marks</th>
        <th>Class</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>101</td>
            <td>Aisha Khan</td>
            <td>Math</td>
            <td>88</td>
            <td>10A</td>
        </tr>
        <tr>
            <td>102</td>
            <td>Rohan Patel</td>
            <td>Science</td>
            <td>92</td>
            <td>10A</td>
        </tr>
        <tr>
            <td>103</td>
            <td>Emily Chen</td>
            <td>English</td>
            <td>85</td>
            <td>10B</td>
        </tr>
        <tr>
            <td>104</td>
            <td>Liam Smith</td>
            <td>History</td>
            <td>79</td>
            <td>10B</td>
        </tr>
        <tr>
            <td>105</td>
            <td>Noah Garcia</td>
            <td>Computer</td>
            <td>95</td>
            <td>10A</td>
        </tr>
    </tbody>
</table>
    <section className="note">
       <span className="note-heading">Note:</span> 
        <ul>
            <li>This is a sample data file for demonstration purposes only.</li>
            <li>All columns that you will submit should match the columns in this sample file.</li>
            <li>Ensure that the data in each column is properly formatted and consistent.</li>
            <li>The file must be in CSV (Comma-Separated Values) format.</li>
            <li>Student being absent is to be marked with a dash (-).</li>
        </ul>
        </section>
    </div>
  )
}

export default SampleReport
