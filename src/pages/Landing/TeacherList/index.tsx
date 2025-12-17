import React, {useState, FormEvent} from 'react';

import PageHeader from '../../../components/PageHeader';
import TeacherItem, { Teacher } from '../../../components/PageHeader/TeacherItem';
import Input from '../../../components/PageHeader/Input';
import Select from '../../../components/PageHeader/Select';

import api from '../../../services/api';

import './styles.css';

  function TeacherList() {
  const [teachers, setTeachers] = useState([]); 
  const [subject, setSubject] = React.useState(''); 
  const [week_day, setWeekDay] = React.useState(''); 
  const [time, setTime] = React.useState(''); 

    async function searchTeachers(e: FormEvent) {
      e.preventDefault(); 

    const response =  await api.get('classes', {
        params: {
          subject,
          week_day,
          time,
        }
     });
    setTeachers(response.data);
  }

  return (
    <div id="page-teacher-list" className="container">
      <PageHeader title="Este são os proffys disponíveis. ">
        <form id="search-teachers" onSubmit={searchTeachers}>
          <Select  
             name="subject" 
             label="Matéria"
             value={subject}
             onChange= {e => { setSubject(e.target.value) }}
             options={[
              { value: 'Artes', label: 'Artes' },
              { value: 'Biologia', label: 'Biologia' },
              { value: 'Matemática', label: 'Matemática' },
              { value: 'Língua Portuguesa', label: 'Língua Portuguesa' },
              { value: 'Química', label: 'Química' },
              { value: 'Física', label: 'Física' },
              { value: 'Educação Física', label: 'Educação Física' },
              { value: 'Geografia', label: 'Geografia' },
             ]}
             />
            <Select  
             name="week_day" 
             label="Dia da semana"
             value={week_day}
             onChange= {e => { setWeekDay(e.target.value) }}
             options={[
              { value: '0', label: 'Domingo' },
              { value: '1', label: 'Segunda-Feira' },
              { value: '2', label: 'Terça-Feira' },
              { value: '3', label: 'Quarta-Feira' },
              { value: '4', label: 'Quinta-Feira' },
              { value: '5', label: 'Sexta-Feira' },
              { value: '6', label: 'Sábado' },
             ]}
             />
          <Input type="time" 
          name="time" 
          label="Hora"
          value={time}
          onChange= {e => { setTime(e.target.value) }}
          />

          <button type="submit">
            Buscar
          </button>
        </form>
      </PageHeader>

      <main>
        {teachers.map((teacher: Teacher) => {
          return <TeacherItem key={teacher.id} teacher={teacher} />;
        })}
      </main>
    </div>
  )
}

export default TeacherList;