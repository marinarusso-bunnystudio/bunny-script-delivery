exports.handler = async (event) => {
  const NOTION_KEY = process.env.NOTION_KEY;
  const { endpoint, body } = JSON.parse(event.body);

  console.log('NOTION_KEY present:', !!NOTION_KEY);
  console.log('Endpoint:', endpoint);
  console.log('Body:', JSON.stringify(body));

  const res = await fetch('https://api.notion.com/v1' + endpoint, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + NOTION_KEY,
      'Notion-Version': '2022-06-28',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  const data = await res.json();
  console.log('Notion response:', JSON.stringify(data));

  return {
    statusCode: 200,
    headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };
};
