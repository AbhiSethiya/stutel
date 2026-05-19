import requests

url = "https://stutel.vercel.app/sitemap.xml"
headers = {
    "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
}

try:
    response = requests.get(url, headers=headers, allow_redirects=True)
    print(f"Status Code: {response.status_code}")
    print(f"Content-Type: {response.headers.get('Content-Type')}")
    print(f"Final URL: {response.url}")
    print("First 100 characters of content:")
    print(response.text[:100])
except Exception as e:
    print(f"Error: {e}")
