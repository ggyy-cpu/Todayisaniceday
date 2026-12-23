// Quiz questions, grouped by lesson. Each key matches a section id in index.html.
// Every answer has its own feedback. The right answer is marked with correct: true.

const quizzes = {
  "what-is-iot": [
    {
      question: "What is the Internet of Things?",
      answers: [
        { text: "A faster type of Wi-Fi", feedback: "Wi-Fi is only one way for objects to connect." },
        { text: "An ecosystem of physical objects connected to the internet", correct: true, feedback: "IoT connects physical objects so they can be monitored from a remote location." },
        { text: "A website that sells smart devices", feedback: "IoT is about the connected objects themselves, not where you buy them." },
      ],
    },
    {
      question: "What can IoT objects do without human intervention?",
      answers: [
        { text: "Interact, collect data and exchange it", correct: true, feedback: "They can share information without anyone standing next to them." },
        { text: "Work only while someone is watching them", feedback: "The point of IoT is that nobody has to watch." },
        { text: "Build new objects", feedback: "IoT objects share data. They don’t build each other." },
      ],
    },
    {
      question: "Which of these is an example of IoT?",
      answers: [
        { text: "A paper shopping list on the fridge door", feedback: "Paper can’t connect to the internet or send data." },
        { text: "A torch with new batteries", feedback: "A torch has power, but no connection and no data to share." },
        { text: "A washing machine that tells your phone the washing is done", correct: true, feedback: "It is a physical object that sends data to you over the internet." },
      ],
    },
  ],

  "things": [
    {
      question: "What does it mean that a Thing is embedded with sensors?",
      answers: [
        { text: "The sensors are built into the object", correct: true, feedback: "Embedded means built in." },
        { text: "The sensors are sold separately", feedback: "Embedded parts belong to the object itself." },
        { text: "The sensors are stored in the cloud", feedback: "Sensors are physical parts, so they sit in the object. Only their data goes to the cloud." },
      ],
    },
    {
      question: "Besides having sensors and software, what must a Thing be able to do?",
      answers: [
        { text: "Move around by itself", feedback: "A fridge never moves, but it can still be a Thing." },
        { text: "Show information on a screen", feedback: "A screen can be useful, but a Thing doesn’t need one." },
        { text: "Connect to other devices and systems and exchange data", correct: true, feedback: "Exchanging data over the internet is what makes it part of IoT." },
      ],
    },
    {
      question: "Why is a smart fridge a Thing when an ordinary fridge is not?",
      answers: [
        { text: "It keeps food colder", feedback: "Both fridges cool food. The difference is the data." },
        { text: "It can share what is inside it over the internet", correct: true, feedback: "It senses its contents and sends that information to your phone." },
        { text: "It uses electricity", feedback: "An ordinary fridge uses electricity too." },
      ],
    },
  ],

  "layers": [
    {
      question: "Which layer is the lowest?",
      answers: [
        { text: "Cloud layer", feedback: "The cloud layer is at the top." },
        { text: "Network layer", feedback: "The network layer sits between the cloud and the edge layer." },
        { text: "Device layer", correct: true, feedback: "It holds the sensors, actuators and devices that people interact with." },
      ],
    },
    {
      question: "What does the network layer do?",
      answers: [
        { text: "Gives the edge layer its internet connection", correct: true, feedback: "It does this with switches, routers and other networking equipment." },
        { text: "Turns data into charts", feedback: "Creating charts and other visuals is a job for the cloud layer." },
        { text: "Measures the temperature", feedback: "Measuring is done by sensors in the device layer." },
      ],
    },
    {
      question: "Where would you find controllers and gateways?",
      answers: [
        { text: "Cloud layer", feedback: "The cloud layer consists of powerful computers and servers in data centres." },
        { text: "Edge or fog layer", correct: true, feedback: "They exchange information with the device layer just below." },
        { text: "Network layer", feedback: "The network layer consists of switches and routers." },
      ],
    },
  ],

  "closed-loops": [
    {
      question: "What makes a control system a closed loop?",
      answers: [
        { text: "It is not connected to the internet", feedback: "“Closed” is about feedback, not about being offline." },
        { text: "It runs once and then stops", feedback: "A closed loop keeps repeating." },
        { text: "The result of each action is measured and fed back to the controller", correct: true, feedback: "That feedback lets the system correct itself." },
      ],
    },
    {
      question: "An air conditioner is set to 24 °C and the sensor reads 27 °C. What is the error?",
      answers: [
        { text: "3 °C", correct: true, feedback: "The error is the gap between the reading and the reference: 27 − 24 = 3." },
        { text: "24 °C", feedback: "24 °C is the reference, which is the target." },
        { text: "27 °C", feedback: "27 °C is the sensor’s reading." },
      ],
    },
    {
      question: "Which part changes the conditions in the room?",
      answers: [
        { text: "Sensor", feedback: "The sensor only measures the room." },
        { text: "Actuator", correct: true, feedback: "The actuator acts. Here, it is the cooling unit." },
        { text: "Reference", feedback: "The reference is the target value, not a part." },
      ],
    },
  ],

  "sensors": [
    {
      question: "What does a sensor do?",
      answers: [
        { text: "Measures a physical property", correct: true, feedback: "It detects information from the physical world, such as temperature or distance." },
        { text: "Turns an electrical signal into movement", feedback: "That describes an actuator." },
        { text: "Stores data in the cloud", feedback: "Storing data is a job for the cloud layer." },
      ],
    },
    {
      question: "Which signal has only two values?",
      answers: [
        { text: "Analogue", feedback: "An analogue signal varies continuously, so it can take many values." },
        { text: "Digital", correct: true, feedback: "A digital signal is either logic 1 or logic 0." },
        { text: "Both of them", feedback: "Only one of them is limited to two values." },
      ],
    },
    {
      question: "In serial communication, what do the start bit and stop bit do?",
      answers: [
        { text: "Turn the sensor on and off", feedback: "They are part of the message, not a power switch." },
        { text: "Set the baud rate", feedback: "The baud rate is the speed of the bits. It is not set by these two." },
        { text: "Mark where each group of data begins and ends", correct: true, feedback: "They show the controller where one group ends and the next can begin." },
      ],
    },
  ],

  "actuators": [
    {
      question: "What does an actuator turn an electrical signal into?",
      answers: [
        { text: "A temperature reading", feedback: "Readings come from sensors." },
        { text: "Physical output", correct: true, feedback: "That output could be light, sound or movement, for example." },
        { text: "A Wi-Fi signal", feedback: "That is the job of a Wi-Fi module." },
      ],
    },
    {
      question: "Where does an actuator’s signal come from?",
      answers: [
        { text: "The controller", correct: true, feedback: "The actuator performs a set action based on the controller’s signal." },
        { text: "The start bit", feedback: "A start bit only marks the beginning of a group of serial data." },
        { text: "The person using the device, every time", feedback: "IoT devices can act without human intervention." },
      ],
    },
    {
      question: "Which of these is an actuator?",
      answers: [
        { text: "A soil moisture sensor", feedback: "It measures, so it is a sensor." },
        { text: "A Raspberry Pi", feedback: "A Raspberry Pi can be used as a controller." },
        { text: "A relay", correct: true, feedback: "A relay is a switch worked by an electrical signal." },
      ],
    },
  ],

  "controllers": [
    {
      question: "Where does a controller collect data from?",
      answers: [
        { text: "Actuators", feedback: "Actuators receive signals from the controller." },
        { text: "Sensors", correct: true, feedback: "It collects their data, then decides what the actuators should do." },
        { text: "Relays", feedback: "A relay is an actuator, so it receives signals instead of measuring." },
      ],
    },
    {
      question: "Besides collecting data, what does a controller provide?",
      answers: [
        { text: "The network or internet connection", correct: true, feedback: "It links the sensors to the rest of the system." },
        { text: "Storage in a data centre", feedback: "Data centres belong to the cloud layer." },
        { text: "Physical output, such as light or sound", feedback: "Physical output comes from actuators." },
      ],
    },
    {
      question: "Which controller is a full computer on a single small board?",
      answers: [
        { text: "Arduino", feedback: "An Arduino is a simpler microcontroller board that runs one program." },
        { text: "Programmable logic controller", feedback: "A PLC is a controller used in industry." },
        { text: "Raspberry Pi", correct: true, feedback: "That sets it apart from a microcontroller board such as an Arduino." },
      ],
    },
  ],

  "sensor-nodes": [
    {
      question: "What does a controller do when it works as a sensor node?",
      answers: [
        { text: "Collects data from sensors and controls actuators", correct: true, feedback: "It does this without human intervention." },
        { text: "Stores data for the whole internet", feedback: "Storing data is a job for the cloud." },
        { text: "Waits for a person to press a button", feedback: "A sensor node works without human intervention." },
      ],
    },
    {
      question: "Why add a Wi-Fi module to a sensor node?",
      answers: [
        { text: "To measure more accurately", feedback: "Accuracy depends on the sensor, not the Wi-Fi." },
        { text: "To make the battery last longer", feedback: "Wi-Fi uses power, so it does the opposite." },
        { text: "To send data to the cloud and receive data from it", correct: true, feedback: "For example, an ESP8266 module can connect an Arduino to Wi-Fi." },
      ],
    },
    {
      question: "In the simplest setup, how do several sensor nodes reach the internet?",
      answers: [
        { text: "Only one node connects, and the rest stay offline", feedback: "In this setup, every node goes online." },
        { text: "Each one connects directly to the same Wi-Fi router", correct: true, feedback: "The router then connects them all to the internet." },
        { text: "Each one needs its own data centre", feedback: "Data centres are shared, and belong to the cloud layer." },
      ],
    },
  ],

  "sensor-node-drawbacks": [
    {
      question: "What can happen when too many nodes connect to one router?",
      answers: [
        { text: "The nodes measure faster", feedback: "The router doesn’t change how fast a sensor measures." },
        { text: "The router may overload and cause connection problems", correct: true, feedback: "This is the burden on the wireless network." },
        { text: "The nodes stop needing power", feedback: "Every node still needs power." },
      ],
    },
    {
      question: "Why does the project cost more when every node is online?",
      answers: [
        { text: "Every node needs its own Wi-Fi module", correct: true, feedback: "The more nodes you add, the more modules you pay for." },
        { text: "Every node needs its own router", feedback: "The nodes share a single router." },
        { text: "Sensors cost more when they are online", feedback: "The sensors are the same. The extra cost is in how they connect." },
      ],
    },
    {
      question: "How does staying connected to Wi-Fi affect a battery-powered node?",
      answers: [
        { text: "It charges the battery", feedback: "A Wi-Fi connection uses power. It doesn’t supply it." },
        { text: "It makes no difference", feedback: "Staying connected takes a lot of power." },
        { text: "It shortens the battery life", correct: true, feedback: "Staying connected to Wi-Fi uses a lot of power." },
      ],
    },
  ],

  "gateways": [
    {
      question: "Where does a gateway sit?",
      answers: [
        { text: "Between the sensor nodes and the internet", correct: true, feedback: "All the nodes send their data through it." },
        { text: "Inside every sensor", feedback: "One gateway serves many sensor nodes." },
        { text: "In a data centre", feedback: "A gateway belongs to the edge or fog layer, close to the nodes." },
      ],
    },
    {
      question: "How do sensor nodes send data to the gateway?",
      answers: [
        { text: "By email", feedback: "The nodes use a wireless protocol made for devices." },
        { text: "Over a local wireless protocol, such as Zigbee", correct: true, feedback: "A protocol is a set of rules that devices follow to communicate." },
        { text: "Through the cloud", feedback: "Data reaches the gateway first, and only then the internet." },
      ],
    },
    {
      question: "What does the gateway do with the data it receives?",
      answers: [
        { text: "Deletes it to save space", feedback: "The data still needs to reach the internet." },
        { text: "Sends it back to the same sensors", feedback: "The data needs to travel onwards, away from the sensors." },
        { text: "Passes it to the Wi-Fi router", correct: true, feedback: "The router then connects to the internet." },
      ],
    },
  ],

  "gateway-benefits": [
    {
      question: "How does a gateway reduce the load on the wireless network?",
      answers: [
        { text: "It makes the router bigger", feedback: "The router stays the same. Fewer devices use it." },
        { text: "It switches the sensor nodes off", feedback: "The nodes keep working, using a local protocol." },
        { text: "It is the only device connected to the router", correct: true, feedback: "The router handles one connection instead of many." },
      ],
    },
    {
      question: "Why can a gateway lower the cost of a project?",
      answers: [
        { text: "The sensor nodes no longer each need their own Wi-Fi connection", correct: true, feedback: "Only the gateway has to connect to the router." },
        { text: "The project needs no sensors", feedback: "The sensors still do the measuring." },
        { text: "Gateways are free", feedback: "A gateway costs money too. The saving is on the nodes." },
      ],
    },
    {
      question: "Why do nodes that use Zigbee have a longer battery life?",
      answers: [
        { text: "Zigbee only works in daylight", feedback: "Zigbee is a wireless protocol, and works day or night." },
        { text: "Zigbee modules use very little power", correct: true, feedback: "They are designed for IoT devices." },
        { text: "Zigbee charges the battery", feedback: "It uses less power, but it doesn’t supply any." },
      ],
    },
  ],

  "rest-api": [
    {
      question: "What does an API help programs do?",
      answers: [
        { text: "Communicate with each other", correct: true, feedback: "An API is a set of routines and software tools for this." },
        { text: "Measure the physical world", feedback: "Measuring is done by sensors." },
        { text: "Run without a computer", feedback: "Programs always need a computer of some kind." },
      ],
    },
    {
      question: "What is REST designed to make easier?",
      answers: [
        { text: "Charging devices", feedback: "REST is about programs, not power." },
        { text: "Drawing charts", feedback: "A program might draw a chart from the data, but REST only helps it get that data." },
        { text: "Programs interacting over the internet", correct: true, feedback: "Services built this way are called RESTful web services." },
      ],
    },
    {
      question: "You check a sensor reading in a phone app. What is the app’s role?",
      answers: [
        { text: "Server", feedback: "The server is the one that replies." },
        { text: "Client", correct: true, feedback: "The client sends a request, and the server replies." },
        { text: "Sensor", feedback: "The sensor took the reading. The app only asks for it." },
      ],
    },
  ],

  "coap-mqtt": [
    {
      question: "A device has very little memory and a slow processor. Which protocol is made for it?",
      answers: [
        { text: "CoAP", correct: true, feedback: "It is made for devices with limited resources." },
        { text: "MQTT", feedback: "In this lesson, MQTT is the choice for a poor connection. Here, the device is what’s limited." },
        { text: "Zigbee", feedback: "Zigbee links nodes to a gateway. It is not one of the two protocols compared here." },
      ],
    },
    {
      question: "The Wi-Fi is poor, so bandwidth is low. Which protocol suits these conditions?",
      answers: [
        { text: "CoAP", feedback: "In this lesson, CoAP is the choice for a limited device. Here, the connection is what’s limited." },
        { text: "REST", feedback: "REST is a type of API, not a protocol for low bandwidth." },
        { text: "MQTT", correct: true, feedback: "It is a lightweight protocol for low bandwidth conditions." },
      ],
    },
    {
      question: "In MQTT, what does the message broker do?",
      answers: [
        { text: "Measures the bandwidth", feedback: "The broker handles messages, not measurements." },
        { text: "Passes messages on to everyone who has subscribed", correct: true, feedback: "Devices publish to the broker, and it delivers to the subscribers." },
        { text: "Repairs broken devices", feedback: "“Broker” means a go-between. It has nothing to do with “broken”." },
      ],
    },
  ],
};
