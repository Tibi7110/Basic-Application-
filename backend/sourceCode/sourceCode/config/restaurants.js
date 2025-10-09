const GlobalContants = {
  RESTAURANTS: [
    {
      id: 1,
      name: "La Piazza",
      rating: "4.5",
      location: {
        long: "26.1025",
        lat: "44.4268",
      },
      startHours: "10:00",
      endHours: "22:00",
      dishes: [
        {
          id: "1",
          name: "Margherita Pizza",
          description: "Classic pizza with tomato, mozzarella, and basil",
          price: "35.00",
        },
        {
          id: "2",
          name: "Tiramisu",
          description: "Traditional Italian dessert with mascarpone and coffee",
          price: "20.00",
        },
      ],
    },
    {
      id: 2,
      name: "Sushi Zen",
      rating: "4.8",
      location: {
        long: "26.1030",
        lat: "44.4280",
      },
      startHours: "12:00",
      endHours: "23:00",
      dishes: [
        {
          id: "1",
          name: "Salmon Nigiri",
          description: "Fresh salmon over seasoned rice",
          price: "18.00",
        },
        {
          id: "2",
          name: "Miso Soup",
          description: "Traditional Japanese soup with tofu and seaweed",
          price: "10.00",
        },
      ],
    },
  ],
  USERS: [
    { username: "BogdanNeacsu@mereuaproape.ro", password: "Parola123", type:"pleb" }, //regular user 🤮
    { username: "CalinSimion@mereuaproape.ro", password: "Parola1234", type:"PowerUser" }, //admin user 😎
  ],
};

module.exports = GlobalContants;
