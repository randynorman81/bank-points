/* Unit 6 assignments. Edit the text here, then reload the page.
   yours = the parts only the student can supply. check = the in-class question the teacher can ask. */
window.V6_ASSIGN = {
  unit: "6",
  title: "Unit 6: Networking and Communication",
  lessons: {
    "6.1": {
      title: "Find Your Own Addresses",
      points: 10,
      goal: "Find the MAC, private IP, and public IP of your own device and router, and explain what each one identifies.",
      tasks: [
        "Find the MAC address and the private IP address of the device you are using (ask your teacher where to look if you do not know).",
        "Find the public IP address that the internet sees for your network.",
        "Label each address as local, private, or public, and write what it identifies.",
        "Explain why the public address is the same for every device in your home."
      ],
      yours: [
        "The MAC and private IP from your own device, written as they appear on your screen.",
        "The public IP you found, and the date and time you looked it up.",
        "Your explanation about the shared public address, in your own words."
      ],
      submit: "Submit the addresses, the labels, and the explanation in Google Classroom. Do not post your public IP online.",
      check: "Be ready to say which of your addresses would change if you moved to another Wi-Fi network."
    },
    "6.2": {
      title: "Trace a Request Through the OSI Layers",
      points: 10,
      goal: "Trace one web request through the seven OSI layers and name the header each layer adds.",
      tasks: [
        "Open a web page in your browser. Write the name of the site you visited.",
        "For the request, list the OSI layers from application to physical, and write what each layer does for that request.",
        "Name one header each layer adds on the way down.",
        "Use the troubleshooting order from this lesson to test your own connection. Write the result of each test."
      ],
      yours: [
        "The name of the site you visited and the time you visited.",
        "Your layer table with a description written in your own words.",
        "The results of your own connection tests, in order."
      ],
      submit: "Submit the layer table and the test results in Google Classroom.",
      check: "Your teacher may ask which layer fails if your Wi-Fi is on but the page does not load."
    },
    "6.3": {
      title: "DNS Lookup Investigation",
      points: 10,
      goal: "Look up the IP address of a name, compare two answers, and explain what a DNS answer does and does not tell you.",
      tasks: [
        "Choose two websites your teacher approves. Look up the IP address of each one (nslookup or a DNS lookup tool).",
        "Look up one of them a second time. Record whether the answer is the same.",
        "Write what the time to live tells you about the answer.",
        "Explain why a DNS answer does not prove who runs the website."
      ],
      yours: [
        "Your two IP answers and the time you looked them up.",
        "Your second lookup result and your note on whether it matched.",
        "Your explanation about DNS and trust, in your own words."
      ],
      submit: "Submit the lookups, the note, and the explanation in Google Classroom.",
      check: "Your teacher may ask what would happen if your DNS server returned a wrong address."
    },
    "6.4": {
      title: "Trace the Route",
      points: 10,
      goal: "Use a traceroute tool to see the routers a packet passes through, and explain what each hop shows.",
      tasks: [
        "Run a traceroute to a site your teacher approves. Copy the first five hops from your own output.",
        "Label the first hop (your home router) and the hop where the public internet begins.",
        "Explain what NAT does to the source address of your packets.",
        "Write one reason a packet might take a different route next time."
      ],
      yours: [
        "Your first five hops, copied from your own traceroute output.",
        "Your labels on the home router and the first public hop.",
        "Your explanation of NAT and route changes, in your own words."
      ],
      submit: "Submit the hop list, the labels, and the explanations in Google Classroom.",
      check: "Be ready to point to your home router on your own traceroute output."
    },
    "6.5": {
      title: "Ports and a Secure Page",
      points: 10,
      goal: "Identify the port of a web page's connection and explain what HTTPS protects.",
      tasks: [
        "Open a secure web page in your browser. Find the lock icon and open its certificate details.",
        "Write the name on the certificate and the date it expires.",
        "State which port HTTPS normally uses, and which port a plain HTTP page uses.",
        "Explain what the certificate proves, and what it does not prove."
      ],
      yours: [
        "The certificate name and expiration date from your own browser.",
        "The page address you checked, and the time you checked it.",
        "Your explanation of the certificate, in your own words."
      ],
      submit: "Submit the certificate details and the explanation in Google Classroom.",
      check: "Your teacher may ask why a sensor stream might choose UDP over TCP."
    },
    "6.6": {
      title: "Wired or Wireless for a Project",
      points: 10,
      goal: "Choose wired or wireless for a real project, and justify the choice with measurements from your own network.",
      tasks: [
        "Pick a project that sends data: a sensor in a room, a device in your home, or a school device you can test.",
        "Measure the speed of the connection in two places: close to the router and farther away. Record both results.",
        "Choose wired or wireless for the project, and explain the choice using your measurements.",
        "Write one risk of the choice you did not pick."
      ],
      yours: [
        "Your two speed measurements from your own network, with the location of each test.",
        "The project you chose and why it needs that kind of link.",
        "Your risk paragraph, written in your own words."
      ],
      submit: "Submit the measurements, the choice, and the risk in Google Classroom.",
      check: "Your teacher may ask what would change if the device moved to the far side of the room."
    },
    "6.7": {
      title: "Bus Choice for a Sensor Board",
      points: 10,
      goal: "Choose a bus for a real sensor board and explain the choice from the speed, device count, and wire count.",
      tasks: [
        "Pick a sensor board or module your teacher shows you. Read its datasheet or label to find which buses it supports.",
        "List the speed, the number of devices, and the wire count for your project.",
        "Choose serial, I2C, or SPI and justify the choice in one paragraph.",
        "Draw the wiring with labeled pins for your choice."
      ],
      yours: [
        "The sensor board you picked, with a photo of its label.",
        "Your speed, device count, and wire count for your project, from your own plan.",
        "Your wiring drawing, drawn by you."
      ],
      submit: "Submit the photo, the plan, the justification, and the drawing in Google Classroom.",
      check: "Be ready to explain how I2C knows which device a message is for."
    },
    "6.8": {
      title: "Unit Check: Fix a Broken Connection",
      points: 20,
      goal: "Troubleshoot a connection problem from a real or simulated failure, one layer at a time, and write a log.",
      tasks: [
        "Your teacher will give you a failure scenario, or you will break your own connection setting in a safe way (for example, a wrong gateway).",
        "Use the troubleshooting order from lesson 6.8. Write each test, its result, and the layer it points to.",
        "Fix the problem by changing one thing at a time. Record each change and its result.",
        "Write a two-paragraph summary: what the problem was, and how your log found it."
      ],
      yours: [
        "Your test log from your own troubleshooting, with each result.",
        "Your record of each change and what it did.",
        "Your summary, written in your own words about your own problem."
      ],
      submit: "Submit the log and the summary in Google Classroom.",
      check: "Your teacher may ask you to find a second fault in the same connection."
    }
  }
};
