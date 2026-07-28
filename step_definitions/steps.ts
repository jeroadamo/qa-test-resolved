import {I, mockApiService} from './common_steps';

Given('the system has programs', async () => {
  await mockApiService.postProgram('10');
});

Given('a program with id {word}', async (id:string) => {
  await mockApiService.getPrograms();
  mockApiService.updateProgramsFromResponse();
  if (!mockApiService.programExists(id)) {
    await mockApiService.postProgram(id);
  }
});

Given('the number of programs is n', async () => {
  await mockApiService.getPrograms();
  mockApiService.updateProgramsFromResponse();
  I.expectAtLeast(mockApiService.programs.length,1);
});

When('the dialog api is requested to create a program with id {word}', async (id:string) => {
  await mockApiService.postProgram(id);
});

When('the dialog api is requested to obtain all programs', async () => {
  await mockApiService.getPrograms();
});

When('the dialog api is requested to delete a program', async () => {
  await mockApiService.deleteProgram();
});

Then('the response has HTTP status {int}', (status: number) => {
  I.expectEqualValue(mockApiService.response.status, status);
});

Then('the response represents the program with id {word}', (id:string) => {
  I.expectNotEmpty(mockApiService.response.data);
  I.expectEqualValue(id,mockApiService.response.data.id);
});

Then('the response contains a program with id {word}', (id:string) => {
  mockApiService.updateProgramsFromResponse();
  I.expectTrue(mockApiService.programExists(id));
});

Then('the response contains n-1 programs', () => {
  const oldProgramsLength = mockApiService.programs.length;
  mockApiService.updateProgramsFromResponse();
  I.expectEqualValue(mockApiService.programs.length, oldProgramsLength-1);
});

Then('the response is an array of programs', () => {
    I.expectArray(mockApiService.response.data);
});

Then('each program has the following properties with values of type', (table: any) => {
    mockApiService.response.data.forEach((program:any) => {
    I.expectProperties(program, {
      id: 'number',
      title: 'string',
      category: 'string',
      updated: 'date',
      created: 'date',
      device: 'object',
      tasks: 'array'
    });

    program.tasks.forEach((task:any) => {
      I.expectProperties(task, {
        title: 'string',
        questions: 'array',
        measurements: 'array'
      });

      task.questions.forEach((question: any) => {
        I.expectProperties(question, {
          _id: 'string',
          text: 'string',
          answer: 'number'
        });
      });

      task.measurements.forEach((measurement: any) => {
        I.expectProperties(measurement, {
          _id: 'string',
          indicator: 'string',
          measure: 'number'
        });
      });
    });
  });
});

Then('tasks contains objects where each object has the following properties with values of type', () => {
  mockApiService.response.data.forEach((program: any) => {
    program.tasks.forEach((task: any) => {
      I.expectString(task.title);
      I.expectArray(task.questions);
      I.expectArray(task.measurements);
    });
  });
});

Then('questions contains objects where each object has the following properties with values of type', () => {
  mockApiService.response.data.forEach((program: any) => {
    program.tasks.forEach((task: any) => {
      task.questions.forEach((question: any) => {
        I.expectString(question._id);
        I.expectString(question.text);
        I.expectNumber(question.answer);
      });
    });
  });
});


Then('measurements contains objects where each object has the following properties with values of type', () => {
  mockApiService.response.data.forEach((program: any) => {
    program.tasks.forEach((task: any) => {
      task.measurements.forEach((measurement: any) => {
        I.expectString(measurement._id);
        I.expectString(measurement.indicator);
        I.expectNumber(measurement.measure);
      });
    });
  });
});