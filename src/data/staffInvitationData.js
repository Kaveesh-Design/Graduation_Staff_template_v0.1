/**
 * =========================================================================
 * K&D MOMENTS — ROYAL IVORY: ACADEMIC EDITION
 * Central Configuration File for the Common University Staff Invitation
 * =========================================================================
 *
 * All university staff members receive the exact same invitation content.
 * Update values below to customise the invitation without touching any
 * React components.
 */

export const staffInvitationData = {
  // Institution Identity
  universityName: '[UNIVERSITY NAME]',
  universityLogo: '/assets/university-logo.png',

  // Optional Generated Background Assets
  assets: {
    frontBackground: '/assets/front-bg.jpg',
    insideBackground: '/assets/inside-bg.jpg',
  },

  // Front Page (3D Cinematic Intro) Copy
  frontPage: {
    eyebrow: 'HONOURING ACADEMIC EXCELLENCE',
    heading: 'A CELEBRATION OF ACHIEVEMENT',
    supportingText:
      'Celebrating the dedication and contributions of our university community.',
    ceremonyLabel: 'UNIVERSITY CONVOCATION CEREMONY',
    openButtonText: 'OPEN STAFF INVITATION',
    skipText: 'Skip Intro',
  },

  // Inside Invitation Header & Titles
  documentLabel: 'OFFICIAL STAFF INVITATION',
  invitationTitle: 'INVITATION',
  invitationSubtitle: 'UNIVERSITY CONVOCATION CEREMONY',

  // Formal Common Staff Invitation Message (split into paragraphs)
  invitationMessage: [
    'With great honour and appreciation, we cordially invite the members of our esteemed university community to attend the University Convocation Ceremony.',
    'This distinguished occasion celebrates the academic accomplishments of our graduating students and recognises the dedication, guidance and invaluable contributions of the academic and university staff who support their educational journey.',
    'Your presence will add significance and prestige to this memorable celebration.',
    'We warmly look forward to welcoming you to this special occasion.',
  ],

  // Event Date (ISO 8601 format used by the live countdown)
  graduationDate: '2027-03-18T09:00:00+05:30',
  displayDate: 'Thursday, 18 March 2027',

  // Convocation Information Cards
  reportingTime: '08:00 AM',
  ceremonyTime: '09:00 AM',
  staffEntrance: 'East Academic Wing — Staff Entrance Gate',
  hallName: 'Main Convocation Auditorium',
  venue: '[University Campus Address / Location]',

  // Academic Dress Code (update with university-approved requirements)
  dressCode: {
    heading: 'ACADEMIC DRESS CODE',
    supportingText:
      'All university staff members are kindly requested to adhere to the prescribed dress code for the convocation ceremony.',
    items: [
      {
        id: 'attire',
        icon: 'award',
        label: 'Official Academic Attire',
        detail: 'To be specified by the University Administration.',
      },
      {
        id: 'formal',
        icon: 'briefcase',
        label: 'Formal / Ceremonial Clothing',
        detail: 'To be specified in accordance with institutional guidelines.',
      },
      {
        id: 'gown',
        icon: 'graduation-cap',
        label: 'Academic Gowns',
        detail: 'Where required for academic procession and stage duties.',
      },
      {
        id: 'footwear',
        icon: 'footprints',
        label: 'Footwear Requirements',
        detail: 'Formal dark footwear recommended as approved by the committee.',
      },
    ],
    note: 'Please refer to the official circular issued by the University Convocation Organising Committee for full dress code specifications.',
  },

  // Special Instructions for All Staff
  specialInstructions: [
    'All staff members are requested to arrive before the specified reporting time.',
    'Please use the designated staff entrance.',
    'Kindly follow the seating arrangements provided by the organising committee.',
    'Follow instructions from the convocation organising staff.',
    'Maintain the required academic dress code.',
    'Please keep the invitation accessible for event verification if required.',
  ],

  // Google Maps Venue Navigation Link (replace with the actual URL)
  mapUrl: 'https://maps.google.com/?q=University+Convocation+Hall',

  // Order of Proceedings (expandable section — replace with approved schedule)
  eventProgramme: [
    {
      time: '08:00 AM',
      title: 'Arrival and Registration',
      description: 'Arrival of academic and university staff via the designated staff entrance and seating.',
    },
    {
      time: '08:45 AM',
      title: 'Academic Procession',
      description: 'Assembly and formal entry of the academic procession into the convocation hall.',
    },
    {
      time: '09:00 AM',
      title: 'Opening Ceremony',
      description: 'Official declaration of the opening of the University Convocation Ceremony.',
    },
    {
      time: '09:30 AM',
      title: 'Degree Awarding',
      description: 'Conferment of degrees, diplomas and academic awards to graduating students.',
    },
    {
      time: '12:00 PM',
      title: 'Closing Ceremony',
      description: 'Closing remarks, official adjournment and departure of the academic procession.',
    },
  ],

  // Closing Section
  closingMessage: {
    headline: 'YOUR PRESENCE HONOURS THIS SPECIAL OCCASION.',
    supportingText:
      'Together, we celebrate knowledge, dedication and the achievement of excellence.',
    salutation: 'With sincere appreciation,',
    committee: 'University Convocation Organising Committee',
  },

  // Share Invitation Details
  share: {
    title: 'University Convocation Ceremony — Official Staff Invitation',
    text: 'You are cordially invited to attend the University Convocation Ceremony. View the official staff invitation:',
  },

  // Studio Brand Identity
  brand: {
    name: 'K&D MOMENTS',
    tagline: 'Beyond an Invitation. A Celebration of Achievement.',
  },
};

export default staffInvitationData;
