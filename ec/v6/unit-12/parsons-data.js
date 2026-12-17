/* Unit 12 Parsons puzzles. Edit the steps here, then reload the page. steps = the right order. decoys = pieces that do not belong. */
window.V6_PARSONS = {
  unit: "12",
  title: "Unit 12: Around the World and in the USA",
  lessons: {
    "12.1": {
      title: "Where Chips Come From",
      problems: [
        {
          title: "From sand to chip",
          story: "Put the steps of making a microchip, in order, at a general level.",
          steps: [
            "Design the chip's circuits with software tools",
            "Make a wafer from purified silicon",
            "Print the circuit patterns onto the wafer in many layers",
            "Cut the wafer into chips and test each one",
            "Package the good chips for use in devices"
          ],
          decoys: ["Paint each chip with a logo"],
          why: "A chip is designed in software, built in fabrication steps on a silicon wafer, tested, and packaged."
        },
        {
          title: "A product with parts from many places",
          story: "Put the steps of one device's parts coming from many countries, in order, from the design to the store.",
          steps: [
            "The company designs the product",
            "Chips, screens, and circuit boards are made by different suppliers",
            "The parts are assembled in a factory",
            "The product ships to stores around the world"
          ],
          decoys: [],
          why: "Modern devices are built from parts made in many places, which is why trade rules matter."
        },
        {
          title: "Why supply is fragile",
          story: "Put the steps of how one shortage can stop a product line, in order.",
          steps: [
            "One supplier cannot deliver a key chip",
            "The factory cannot finish assembly without that chip",
            "Products are delayed in stores",
            "The company must find another supplier or redesign"
          ],
          decoys: ["The product is delayed because the box is too big"],
          why: "A single missing part can stop an entire product, so suppliers are a risk."
        },
        {
          title: "Recycle the device",
          story: "Put the steps of a device's end-of-life handling, in order.",
          steps: [
            "The user takes the device to a collection point",
            "The device is sorted by material",
            "Hazardous parts are removed safely",
            "The useful metals and plastics are recovered"
          ],
          decoys: [],
          why: "Proper recycling removes hazardous parts and recovers useful materials."
        }
      ]
    },
    "12.2": {
      title: "Rules and Standards Across Borders",
      problems: [
        {
          title: "Get a device approved",
          story: "Put the steps of getting a radio device approved for sale in the United States, in order, at a general level.",
          steps: [
            "The company designs the device",
            "The device is tested for radio interference",
            "The company gets the required approval (such as FCC authorization)",
            "The device is labeled and sold"
          ],
          decoys: ["The device is approved by the store's manager"],
          why: "Radio devices must be tested and authorized before sale so they do not interfere with other equipment."
        },
        {
          title: "Standards in other markets",
          story: "Put the steps of selling one product in Europe and the United States, in order.",
          steps: [
            "The company identifies the rules for each market",
            "The product is tested against each set of rules",
            "The company keeps the test records",
            "The product is labeled for each market before it ships"
          ],
          decoys: [],
          why: "Each market has its own rules, so a product often needs separate tests and labels."
        },
        {
          title: "Privacy rules for a connected device",
          story: "Put the steps of a connected device meeting a privacy rule such as GDPR, in order.",
          steps: [
            "The company identifies the personal data the device collects",
            "The company asks for consent where the rule requires it",
            "The company limits data collection to what it needs",
            "The company lets users see, change, or delete their data"
          ],
          decoys: ["The company adds more colors to the box"],
          why: "Privacy rules control what data is collected, how consent works, and what users can do with their data."
        },
        {
          title: "Restricted materials",
          story: "Put the steps of a company meeting a restricted-substances rule such as RoHS, in order.",
          steps: [
            "The company lists the materials in each part",
            "The company checks each material against the restricted list",
            "The company replaces any restricted material with an allowed one",
            "The company keeps records for its suppliers and buyers"
          ],
          decoys: [],
          why: "Restricted substance rules limit hazardous materials in electronics, so companies must track their parts."
        }
      ]
    }
  }
};
