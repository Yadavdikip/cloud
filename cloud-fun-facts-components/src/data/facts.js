const facts = [
  { category: 'AWS', icon: '☁️', title: 'Amazon S3 stores data as objects inside buckets.', funny: 'Imagine a gigantic cloud warehouse. Your files are packages, and buckets are the shelves that keep everything organized.', detail: 'S3 is object storage designed to store and retrieve data from anywhere.' },
  { category: 'Networking', icon: '🌐', title: 'DNS translates domain names into IP addresses.', funny: 'DNS is the internet’s phonebook. You ask for a website by name, and DNS finds the number your computer needs to call.', detail: 'Domain Name System helps people use memorable names instead of numerical IP addresses.' },
  { category: 'Cloud', icon: '🚀', title: 'Cloud resources can scale with demand.', funny: 'Your app can call in extra computing muscle during a rush—and scale back when the crowd goes home.', detail: 'Elasticity helps cloud workloads adjust capacity based on changing requirements.' },
  { category: 'AWS', icon: '⚡', title: 'AWS Lambda runs code without managing servers.', funny: 'Lambda is like an on-call helper: it wakes up when a request arrives, does the task, and then clocks out.', detail: 'Lambda is a serverless, event-driven compute service.' },
  { category: 'Security', icon: '🔐', title: 'IAM manages access to AWS resources.', funny: 'IAM is the cloud’s security desk. It checks who you are and what you’re allowed to touch before handing over the keys.', detail: 'Identity and Access Management uses identities, policies, and permissions to control access.' },
  { category: 'Networking', icon: '📡', title: 'Routers forward packets between networks.', funny: 'A router is a traffic director for data—helping packets take a path toward the right destination.', detail: 'Routers use routing information to forward traffic across networks.' },
  { category: 'Database', icon: '🗄️', title: 'DynamoDB is a managed NoSQL database.', funny: 'Think of it as a super-organized digital filing system built to find the right record really quickly.', detail: 'DynamoDB is a managed key-value and document database.' },
  { category: 'Cloud', icon: '💻', title: 'Cloud computing offers resources on demand.', funny: 'Instead of buying a whole server room, you can rent the computing power you need—when you need it.', detail: 'On-demand provisioning helps teams access computing resources without owning all the hardware.' },
  { category: 'Security', icon: '🛡️', title: 'Encryption helps protect data.', funny: 'Encryption turns readable information into a secret message—without the right key, it looks like gibberish.', detail: 'Encryption protects confidentiality while data is stored or transmitted.' },
];
const categories = ['All topics', 'AWS', 'Networking', 'Cloud', 'Security', 'Database'];


export { facts, categories };
