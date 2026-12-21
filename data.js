// Capstone Project Design Log – Group 56
// Data extracted from the project SQL database export.
// Edit this file to add or change entries; the site renders from it directly.

window.DESIGN_LOG = {
  project: {
    title: "Capstone Project Design Log",
    group: "Group 56",
    members: ["Aishwin Varghese", "Christopher Lam", "Deven Patel", "Tony Trieu"],
    source: "Extracted from Project SQL Database",
    rangeStart: "2026-09-21",
    rangeEnd: "2026-11-29"
  },
  entries: [
    {
      id: 1,
      date: "2026-09-21",
      title: "Initial Project Outline & Feasibility",
      category: "Milestone",
      createdAt: "2026-10-27 05:41:17 UTC",
      sections: [
        {
          heading: "Need",
          items: [
            "Immersive projection-mapped experiences are expensive and often require large, dedicated spaces.",
            "Existing immersive exhibits commonly rely on expensive screens or custom-built infrastructure.",
            "Interactive immersive exhibits can require specialized hardware and software.",
            "Artists may not have an accessible way to create and deploy content for immersive installations without technical knowledge.",
            "High costs limit access to immersive art experiences.",
            "A modular, repeatable platform could make immersive exhibits more accessible to smaller organizations, universities, and individual artists."
          ]
        },
        {
          heading: "Objective",
          items: [
            "Develop a modular enclosure for immersive projection-mapped experiences.",
            "Pre-defined layouts for screens, cameras, projections, etc.",
            "Pre-defined shapes for rooms that can be combined or scaled (rectangular prism, cylinder, etc.)",
            "Use projection mapping onto physical panels instead of dedicated screens to reduce cost.",
            "Incorporate an interactive element implemented with some sort of CV (camera, thermal, IR) such as touch, eye tracking, a physical controller such as a rotating cube or ball, or an AI agent.",
            "Develop a software platform that allows artists to upload and customize experiences.",
            "Create a Prusa-style open platform where users can purchase components, install the software, and assemble the system themselves.",
            "Demonstrate that an immersive experience can be created with a smaller footprint and lower cost than traditional installations."
          ]
        },
        {
          heading: "Constraints",
          items: [
            "Enclosure for prototype will be approximately 1 m² / porta-potty size.",
            "Projectors, panels, mounting hardware, sensors, and other components can become expensive; develop cost-effective alternatives.",
            "Budget may be limited to suppliers available through the university's Quest account; confirm this with the supervisor.",
            "Creating high-quality art/content may require commissioning artists or having the team create the content themselves.",
            "Advanced interaction methods such as eye tracking may need to be treated as stretch goals.",
            "Limited by computer hardware available to run graphics processing."
          ]
        },
        {
          heading: "Criteria",
          items: [
            "Cost: The system should be significantly less expensive than a comparable traditional immersive installation.",
            "Modularity: Components should be easy to assemble, replace, expand, or modify.",
            "Interactivity: Users should be able to interact with the projected experience in a meaningful way.",
            "Usability: Artists should be able to upload and configure content without extensive technical knowledge.",
            "Flexibility: The same hardware should support multiple different artistic experiences."
          ]
        },
        {
          heading: "Rough Plans",
          items: [
            "Design and build a small, modular enclosure suitable for a single user.",
            "Use physical panels as projection surfaces rather than traditional screens.",
            "Select affordable, commercially available projectors and mounting hardware.",
            "Develop one simple interaction method, with a physical controller such as a rotating cube/ball as a potential starting point.",
            "Develop a basic web/mobile interface for uploading and configuring experiences.",
            "Create one demonstration art experience for the prototype.",
            "Design the software so additional experiences can be uploaded in the future.",
            "Produce CAD designs, assembly instructions, software documentation, and a bill of materials.",
            "Investigate whether university funding can be used to purchase equipment.",
            "Discuss the possibility of a faculty funding pitch with the supervisor, using previous university equipment purchases such as the Jetson Nano as a precedent."
          ]
        }
      ]
    },
    {
      id: 2,
      date: "2026-10-06",
      title: "Preliminary Design Presentation",
      category: "Design",
      createdAt: "2026-10-28 23:41:17 UTC",
      sections: [
        {
          heading: null,
          items: [
            "Started work on Preliminary Design Presentation.",
            "Narrowed and increased specificity on constraints and criteria.",
            "Selected primary design of a rectangular space with projectors mounted via a center truss."
          ]
        }
      ]
    },
    {
      id: 3,
      date: "2026-10-13",
      title: "Meeting with Rob Gorbet",
      category: "Design",
      createdAt: "2026-10-28 23:43:25 UTC",
      sections: [
        {
          heading: "Notes from meeting with Rob",
          items: [
            "Image displaying techniques: front projection, rear projection, lcd displays.",
            "Front projection would be difficult to do in a tight small space due to shadows.",
            "Look into eyepool in the Kitchener museum.",
            "Look into open source projects that may be already doing what we're trying to achieve.",
            "Look into TouchDesigner.",
            "Make use of Kinect.",
            "Video can be challenging in a non-controlled space (multiple people, changing lighting conditions).",
            "Touch objects can be easy to implement (capacitive touch, proximity sensor, etc).",
            "Audio is easy to implement (microphone module and arduino to monitor sound lvls), just can be difficult with multiple people in the enclosure."
          ]
        }
      ]
    },
    {
      id: 4,
      date: "2026-10-27",
      title: "Block Diagram",
      category: "Software",
      createdAt: "2026-10-29 00:44:17 UTC",
      sections: [
        {
          heading: null,
          items: [
            "Created preliminary block diagram for our system.",
            "Established that our MVP will utilize two Kinect sensors for user input, two projectors for image generations, and a soundbar for audio output.",
            "Established preliminary software stack as well, using Godot for primary engine and graphics generation."
          ]
        }
      ]
    },
    {
      id: 5,
      date: "2026-11-10",
      title: "Design Brainstorming Session",
      category: "Design",
      createdAt: "2026-11-10 23:19:05 UTC",
      sections: [
        {
          heading: "Enclosure Structure and Wall Modules",
          items: [
            "Fixed wall length agreed: simpler to build and better for projection mapping (fixed ratio).",
            "Modular design: wall modules connect like Lego, with right-angle and straight fasteners.",
            "T-slot use minimized: reserved for mounting points only. Longer structural members use square tubing instead; users may need to cut tubing to length (band saw acceptable).",
            "Projection material options discussed: panels within each module (seams visible at joins) vs. single sheet over assembled wall (no seams, preferred).",
            "Poster pole tensioning system worth exploring for screen tension — clip fits into T-slot; needs a custom bracket or minor modification.",
            "Entry point: single entry/exit with magnetic curtain on one wall."
          ]
        },
        {
          heading: "Projector and Camera Mounting",
          items: [
            "Projector(s) mounted centrally on a ceiling lattice/overhang — fixed wall length enables this without a center support pillar.",
            "Kinect placement unresolved: needs to be at waist height to sense properly. Top-down mount won't work well for skeleton tracking. Options: fixed hole cut through wall, adjustable pedestal stand, or corner rail. Peephole through projection wall viable since Kinect is infrared (unaffected by projected light).",
            "Sliding camera carriage idea floated: rail on upper beam with a small rolling mount — useful for repositioning based on vantage point; detail TBD."
          ]
        },
        {
          heading: "Sensing and Interactivity",
          items: [
            "Kinect chosen for accessibility, community support, and existing platform. Two Kinects max before compute becomes a concern; two units could demonstrate multi-wall tracking.",
            "Minimum viable: skeleton/limb tracking (already demoed). Stretch goals: hand/finger tracking, 3D sensing, additional Arduino sensors.",
            "Arduino prop idea: handheld object with embedded Arduino for physical interactivity.",
            "Fisheye lens / rectilinear projection experiment: decided to shelve for now — too much testing overhead; budget better spent elsewhere."
          ]
        },
        {
          heading: "Software Platform",
          items: [
            "GUI-based, node/signal-style platform (like Qt signals or TouchDesigner) — pose triggers a signal, signal triggers a visual event.",
            "Self-hosted on local network, single machine first — GUI accessible from same machine or another on the network.",
            "Simple demo experience to be built on top of the platform for demo day — Godot contacts available to help.",
            "Mobile app: stretch goal only."
          ]
        },
        {
          heading: "Delegation and Next Steps",
          items: [
            "Sensor/Kinect work: Deven.",
            "Web server, projection mapping, GUI platform: Chris.",
            "CAD, structural design, hardware mounting design: Tony & Aishwin.",
            "FEA load analysis for structural integrity with a safety factor of 1.5.",
            "Audio: soundbar deferred as stretch goal; Kinect mic usable in the meantime.",
            "Further ambiguities to be resolved over Discord as build work begins."
          ]
        },
        {
          heading: "Action Items",
          items: [
            "Test Kinect tracking at various mounting heights (Deven) — determine if waist-level or near-head placement is viable before committing to a fixed hole position.",
            "Investigate poster pole tensioning for screen attachment — check if the clip mechanism fits a T-slot and whether a custom bracket is needed."
          ]
        }
      ]
    },
    {
      id: 6,
      date: "2026-11-24",
      title: "Work Session",
      category: "Software",
      createdAt: "2026-11-24 22:55:42 UTC",
      sections: [
        {
          heading: "Dual Kinect Implementation",
          items: [
            "Both Kinects are read by the software.",
            "Round-robin skeleton sensing works; will have to clearly define what a malformed skeleton looks like to refine round-robin algo.",
            "Audio-based triangulation is implemented but does not work."
          ]
        },
        {
          heading: "Projection",
          items: [
            "Projection implemented but resulted in server failures.",
            "Will diagnose asap."
          ]
        }
      ]
    },
    {
      id: 7,
      date: "2026-11-26",
      title: "Mechanical CAD & Structural Validation",
      category: "Design",
      createdAt: "2026-11-26 21:14:08 UTC",
      sections: [
        {
          heading: "Structural Frame & Joints",
          items: [
            "Finalized modular enclosure frame using 25mm x 25mm T-slot aluminum extrusions (2m lengths) with overhead cross-rail supports and adjustable carriage mounts for projectors and Kinects.",
            "Designed upper corner interfaces featuring a 3-way T-slot junction, top surface-mounted L-plate for 90-degree rigidity, and dual interior gussets to transfer horizontal crossbar loads into vertical pillars.",
            "Designed base corner footings with dual gusset L-brackets, tall dual-bolt vertical flanges for T-slot clamping, and a symmetric 10-degree flared foot profile to prevent corner interference in straight, L-shaped, or rectangular layouts."
          ]
        },
        {
          heading: "Load Analysis & Optical Surface Selection",
          items: [
            "Completed preliminary structural load analysis for ceiling cross members (σyield = 170 MPa), achieving a safety factor of 18.61 for a single cross member and 3.11 for a single pillar.",
            "Validated throw ratio geometry (TR ≈ 1 at D = 1.0 m centre-to-wall for W = 2.0 m walls using tested Wiimius L1) with opposing-side projector placement.",
            "Selected 4' x 8' HDF panels coated in matte white paint (~70-80% reflectance) to exceed the 63% minimum surface reflectance requirement for 300 lm projectors at a 4 m² wall area."
          ]
        }
      ]
    },
    {
      id: 8,
      date: "2026-11-27",
      title: "Software Architecture & Maya CMS Implementation",
      category: "Software",
      createdAt: "2026-11-27 23:32:45 UTC",
      sections: [
        {
          heading: "System Architecture & Pipeline",
          items: [
            "Finalized Windows 11 software architecture linking dual Kinect v1 sensors (USB) to a C# SDK bridge (~30 Hz torso skeleton tracking) and Python gesture tracker (UDP to OSC at ~25 Hz for raised hands, waving, and no motion).",
            "Connected tracking and scene compilation over OSC to Godot 4.3 (driving 4x blended 1080p projectors via HDMI) and SuperCollider (driving audio output to the soundbar)."
          ]
        },
        {
          heading: "Maya Browser-Based Content Management System",
          items: [
            "Built the Scratch-style visual scene editor (Maya) using Python FastAPI over HTTP so artists can create interactive exhibits without coding.",
            "Implemented JSON scene storage (supporting up to 64 scripts x 32 blocks), one-click scene compilation/broadcast over OSC, and art asset uploads (PNG, JPG, WEBP up to 8 MiB).",
            "Added WebSocket live telemetry and a browser preview pane displaying real-time skeleton tracking, sensor angles, and JSON tile payloads."
          ]
        }
      ]
    },
    {
      id: 9,
      date: "2026-11-28",
      title: "Final Design Presentation Collaboration",
      category: "Milestone",
      createdAt: "2026-11-28 22:48:19 UTC",
      sections: [
        {
          heading: null,
          items: [
            "Group worked together to assemble and refine the Final Design Presentation slide deck for Capstone Project Group 56.",
            "Consolidated problem statement, measurable engineering criteria (1080p @ 60 Hz, ≥ 300 lm, < 50 ms latency, ≤ $1000 compute budget), mechanical CAD renders, and load calculations.",
            "Integrated electrical power budget (412.5 W total draw with 25% design margin across laptop, 4x pico projectors, 2x Kinects, and soundbar).",
            "Compiled full Bill of Materials.",
            "Captured live screenshots of the Maya scene editor, asset uploader, and Kinect skeleton tracking demo for presentation slides."
          ]
        }
      ]
    },
    {
      id: 10,
      date: "2026-11-29",
      title: "Final Design Concept Sign-Off & Next Phase Readiness",
      category: "Milestone",
      createdAt: "2026-11-29 20:15:33 UTC",
      sections: [
        {
          heading: null,
          items: [
            "Completed final team review of all mechanical, electrical, and software subsystems following Final Design Presentation preparation.",
            "Verified alignment between the CAD assembly, the optical layout of the 4-projector, the power budget, and the Maya/Godot/SuperCollider software pipeline.",
            "Confirmed readiness to transition into full physical prototyping, component procurement, and multi-wall calibration."
          ]
        }
      ]
    }
  ]
};
