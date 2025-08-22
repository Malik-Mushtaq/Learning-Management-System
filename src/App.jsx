import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Screens/Login';
import Signup from './Screens/Signup';
import Dashboard from './Screens/Dashboard';
import StudentList from './Screens/StudentList';  
import StudentReg from './Screens/StudentReg';
import StudentEdit from './Screens/Studentedit';
import TeacherList from './Screens/Teacherlist';
import TeacherReg from './Screens/TeacherReg';
import SubjectList from './Screens/SubjectList';
import SubjectReg from './Screens/SubjectReg';
import EditSubjectForm from './Screens/EditSubject';
import AdmissionFormScreen from './Screens/AdmissionFormScreen';
import SyllabusReg from './Screens/Syllabusreg';
import SyllabusList from './Screens/SyllabusList';
import ClassForm from './Screens/Classform';
import ClassList from './Screens/ClassList';
import ClassEdit from './Screens/Classeditform';
import SchoolReg from './Screens/SchoolReg';
import TeacherEdit from './Screens/Teacheredit';
import TeacherTransfer from './Screens/TeacherTransfer';
import StudentTransfer from './Screens/StudentTransfer';
import ProtectedRoute from './Routes/ProtectedRoute';
import GetAuthorization from './Routes/GetAuth';
import  FeesStructure  from './Screens/FeesStructure';
import FeesSubmission from './Screens/FeesSubmission';
import FeesVoucher from './Screens/FeesVoucher'
import ExamSchedule from './Screens/ExamsSchedule';
import ExamResult from './Screens/ExamsResult';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<GetAuthorization />}>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />}>

            <Route path='school'>
            <Route path="schoolreg" element={<SchoolReg />} />
            </Route>

            <Route path='class'>
            <Route path="classreg" element={<ClassForm />} />
            <Route path="classlist" element={<ClassList />} />
            <Route path="classreg/:id" element={<ClassEdit />} />
            </Route>

            <Route path='student'>
            <Route path="studentlist" element={<StudentList />} />
            <Route path="studentreg" element={<StudentReg />} />
            <Route path="studentreg/:id" element={<StudentEdit />} />
            <Route path="studenttransfer" element={<StudentTransfer />} />
            </Route>

            <Route path='subject'>
            <Route path="subjreg" element={<SubjectReg />} />
            <Route path="subjreg/:id" element={<EditSubjectForm />} />
            <Route path="subjlist" element={<SubjectList />} />
            </Route>

            <Route path='teacher'>
            <Route path="teacherlist" element={<TeacherList />} />
            <Route path="teacherreg" element={<TeacherReg />} />
            <Route path="teacherreg/:id" element={<TeacherEdit />} />
            <Route path="teachertransfer" element={<TeacherTransfer />} />
            </Route>

            <Route path='syllabus'>
            <Route path="syllabusreg" element={<SyllabusReg />} />
            <Route path="syllabuslist" element={<SyllabusList />} />
            </Route>

            <Route path='admission'>
            <Route path="admissionform" element={<AdmissionFormScreen />} />
            </Route>

            <Route path='fees'>
            <Route path="feesstructure" element={<FeesStructure/>}></Route>
            <Route path='feessubmission' element={<FeesSubmission/>}></Route>
            </Route>

            <Route path='exams'>
              <Route path='schedule' element={<ExamSchedule/>}></Route>
              <Route path='results' element={<ExamResult/>}></Route>
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
