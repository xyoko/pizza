type Person = {
  name: string;
  age: number;
};

type Animal = {
  nickname: string;
  age: number;
};

const person1: Person = {
  name: "Alice",
  age: 30,
};

const animal1: Animal = {
  nickname: "Buddy",
  age: 5,
};

function uploadData<TData>(data: TData) 
 {
  return {
    uploadedAt: new Date(),
    data: data,
  };
}

const uploadedPerson = uploadData(person1);
const uploadedAnimal = uploadData(animal1);


uploadedPerson.data.