# [APP NAME TBD] #
## Problem Space ##
Effective communication is a fundamental need, yet Deaf and hard-of-hearing individuals often face barriers in daily interactions with hearing individuals who do not know sign language. In South Africa, this communication barrier affects millions of people.

According to the National Council of and for Persons with Disabilities (NCPD) and the World Report on Hearing 2021 published by the World Health Organization (WHO), roughly 20% (12.4m) of the South African population experiences hearing loss with severity ranging from mild to complete loss (National Council of and for Persons with Disabilities [NCPD], 2025). Many of these individuals face difficulty communicating with hearing individuals in their everyday lives, and may rely on other forms of communication such as text.

However, deaf individuals who use sign language as their main language, especially those who have been deaf from birth and/or have not had significant exposure to spoken language, can experience difficulty processing plain language as sign language is an independent language with its own syntax and grammatical rules (Sign Solutions, 2021).

When hearing individuals read written language, speech is a significant tool that allows the reader to retrieve the meaning of the word. However, deaf readers cannot use speech, and instead will need to try and associate each written word with the signed word, making communication unnecessarily frustrating (Ludden, 2015). To address these challenges and make communication smoother, our web application focuses on converting text or speech inputs into sign language gloss.


## Our Solution: [APP NAME TBD] ##
In everyday situations like banking, hospitals, or classrooms, Deaf and hearing individuals often struggle to communicate effectively. The team, in collaboration with DeafTouch, aims to bridge this gap with an intuitive web application.

This app, [app name TBD], is designed to bridge the communication gap between hearing and Deaf users in everyday interactions. A hearing user opens the DeafTouch app on their mobile device and records a short spoken message. The mobile-friendly web-app converts the speech into editable text, allowing the user to ensure accuracy, and then prompts them to select the intended emotional tone. The finalized message is translated into sign language through an AI-powered avatar that conveys both the content and emotion.
[Please note: The implementation of an expressive avatar is a potential enhancement rather than a guaranteed feature]

The experience is designed to be simple, user-friendly, and accessible. Users can personalize their profile, save and replay translated messages, and use shortcuts for frequently spoken phrases. These features support faster and controlled communication.

## Target Users ##
Our application is designed to serve both Deaf and hearing users, bridging communication gaps in everyday interactions.
1. __Hearing individuals__ who wish to communicate with Deaf individuals more effectively but do not know sign language. This group includes friends, family members, colleagues, and service providers. They often face frustration when instructions or messages are misunderstood due to a lack of a shared communication medium. Our app helps them convey their messages clearly in SASL.
2. __Deaf individuals__ who rely on South African Sign Language (SASL) as their primary means of communication. These individuals frequently encounter barriers in daily interactions, particularly with hearing individuals unfamiliar with SASL, which can make simple tasks like banking, attending classes, or visiting hospitals time-consuming or stressful. Our app provides translation and a smoother way to understand messages from hearing individuals.

## Features and Prioritization Rationales ##
### Must-Haves ###
These features are essential to the core purpose of the app and enable real-time translations to emotionally expressive sign language outputs, facilitating communication between hearing and Deaf users.
- __Recording Speech__: Hearing user must be able to record a short sentence on the app (there should also be an option to type instead of speaking if preferred)
- __Speech to Text Conversion__: The recorded sentence must be translated from speech to text
- __Text to Sign Language Conversion__: Text is converted into sign language using AI
- __Emotion Selection__: Should be able to select intended emotional tone of their message (eg. happy, sad, excited, etc..)
- __Expression of Emotion__: The selected emotion should be expressed along with the sign language translation, either through the avatar or other means
### Should-Haves ###
These features are not required for the basic functionality, but help to improve efficiency, accuracy, and overall translation experience.
- __Editing Text__: User should be able to edit and save translated text for accuracy
- __Save Messages__: User should be able to save and replay translated messages
- __Shortcuts for Common Phrases__: User should be able to quickly access and translate common phrases like “sorry” and “thankyou”
### Nice-to-Haves ###
These features provide user personalization and enhance user experience, but are not required for the app’s core functionality.
- __Complete functional avatar__ [aspirational]: an avatar which expresses intended emotion and translated content through facial expressions, body language, and sign language
- __Profile__: Users should be able to sign up and login, and view their account history
- __Help page__: tutorials and guidelines
- Users should be able to customize and __personalize__ their avatars

## Future Enhancements ##
While not part of the application’s initial MVP, the following features highlight significant next steps for possible future development.
- __Custom Translation Model__: Replace third-party LLMs with an SASL-trained machine learning model for text-to-gloss translation, improving accuracy and handling of linguistic nuances
- __Translation API for Public Use__: Extract the translation logic to create a developer-friendly API, allowing other applications and services to integrate SASL translation
- __Multilingual Support__: Extend the application to support additional sign languages beyond SASL, increasing accessibility for other sign language users


## Market Research & Competition ##
Existing sign-language translation applications that translate from speech/text to sign language animations demonstrate the strong global demand for applications like our own. For example, competitors like [HandTalk](https://play.google.com/store/apps/details?id=br.com.handtalk&hl=en_CA) have over 5 million downloads and over 65k reviews on Google Play, while competitors like [Sign.MT](https://sign.mt/) report thousands of users globally and over 106k Google impressions despite lacking a dedicated marketing team (Moryossef, 2024). Similarly, [Signvrse](https://signvrse.com/) had over 2000 users on its web platform as of August 2025 and has piloted in 2+ countries (MultiLingual, 2025). Together, these applications demonstrate not only the market demand but the practicality of a speech/text to sign-language translator.

However, none of these existing applications currently support South African Sign Language (SASL). Signvrse only supports Kenyan Sign Language, HandTalk supports ASL and Libras, and Sign.MT partially supports 43 sign languages, none of which are SASL. This leaves a gap in accessibility for SASL users and under-serves the community despite South Africa having approximately 600,000 SASL users (NCPD, 2025). Furthermore, the only major SASL-focused application with 10k downloads on Google Play, [SASL DEAFinition](https://play.google.com/store/apps/details?id=com.edeafmobile&hl=en_CA), only provides a dictionary-like service. Users are able to search or browse specific words to communicate with Deaf individuals, but cannot translate dialogue in real-time which limits its practicality in daily conversations. This indicates a strong opportunity for more accessible and localized translation solutions supporting SASL.

## General Insights ##
- High global demand exists for sign-language translation applications, yet there is a lack of support for South African Sign Language users
- Continuous feedback from Deaf users is crucial to validate the accuracy and usability of application features
- Mobile support is needed for portability and practical use in everyday situations
- Simple and intuitive interfaces are critical to ensure smooth navigation for individuals unfamiliar with SASL

## References ##
Ludden, D. (2015, July 20). _Can You Read a Language You Can’t Hear?_ https://www.psychologytoday.com/ca/blog/talking-apes/201507/can-you-read-language-you-can-t-hear

Moryossef, A. (2024). sign.mt: Real-Time Multilingual Sign Language Translation Application. _Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing: System Demonstrations_, 182–186. https://aclanthology.org/2024.emnlp-demo.19/

MultiLingual. (2025, August 15). _Kenyan Startup Signvrse Develops AI-Powered Sign Language Translation Platform_. https://multilingual.com/signvrse-ai-translation/

National Council of and for Persons with Disabilities (NCPD). (2025, February 27). _Prevalence and impact of hearing loss in South Africa_. https://ncpd.org.za/prevalence-and-impact-of-hearing-loss-in-south-africa/

Sign Solutions. (2021, December 18). _Why do some Deaf people struggle with written text?_ https://www.signsolutions.uk.com/why-do-some-deaf-people-struggle-with-written-text/


