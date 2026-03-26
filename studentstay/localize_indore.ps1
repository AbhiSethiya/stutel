$propFile = "c:\Users\HP\WebstormProjects\studentstay\app\src\data\properties.ts"
$content = Get-Content $propFile -Raw

# Prop 1: HelloWorld Skyz
$content = $content -replace "IIT Delhi", "DAVV Takshashila Campus"
$content = $content -replace "Modern Single Room near DAVV Takshashila Campus", "HelloWorld Skyz Premium PG - Vijay Nagar"
$content = $content -replace "Hauz Khas, Block C", "Vijay Nagar, Near Scheme 54"
$content = $content -replace "'New Delhi'", "'Indore'"
$content = $content -replace "'Delhi'", "'Madhya Pradesh'"
$content = $content -replace "110016", "452010"
$content = $content -replace "Hauz Khas Metro", "Vijay Nagar Square"
$content = $content -replace "Hauz Khas Village", "56 Dukan"
$content = $content -replace "AIIMS Hospital", "Bombay Hospital"
$content = $content -replace "Select Citywalk Mall", "C21 Mall"
$content = $content -replace "Deer Park", "Meghdoot Garden"

# Prop 2: Meenu Girls Hostel
$content = $content -replace "Delhi University", "SGSITS College"
$content = $content -replace "Shared Student Apartment - 2 Beds near DU", "Meenu Girls Hostel - Geeta Bhawan"
$content = $content -replace "Kamla Nagar, Block 4", "Geeta Bhawan Square"
$content = $content -replace "110007", "452001"
$content = $content -replace "Ramjas College", "Prestige Institute"
$content = $content -replace "Kamla Nagar Market", "Geeta Bhawan Market"
$content = $content -replace "Vishwavidyalaya Metro", "Palasia Square"
$content = $content -replace "Hudson Lane", "Chappan Dukan"
$content = $content -replace "Malka Ganj Park", "Palasia Selfie Point"

# Prop 3: Happy Boys Hostel
$content = $content -replace "Christ University", "Renaissance University"
$content = $content -replace "Premium Student Hostel - Koramangala, Bangalore", "Happy Boys Hostel - Bhanwar Kua"
$content = $content -replace "Koramangala 5th Block", "Bhanwar Kua Square"
$content = $content -replace "'Bangalore'", "'Indore'"
$content = $content -replace "'Karnataka'", "'Madhya Pradesh'"
$content = $content -replace "560095", "452001"
$content = $content -replace "IIM Bangalore", "IIM Indore"
$content = $content -replace "Koramangala Metro", "Bhawarkua Chauraha"
$content = $content -replace "Forum Mall", "Bhawarkua Market"
$content = $content -replace "100 Feet Road", "AB Road"
$content = $content -replace "St. Johns Hospital", "Apple Hospital"

# Prop 4: GetSetHome Niwaas
$content = $content -replace "IIT Bombay", "NMIMS Indore"
$content = $content -replace "Luxury Studio Apartment - Powai, Mumbai", "GetSetHome-Niwaas Unisex PG - MR 10"
$content = $content -replace "Hiranandani Gardens, Powai", "MR 10 Road, Super Corridor"
$content = $content -replace "'Mumbai'", "'Indore'"
$content = $content -replace "'Maharashtra'", "'Madhya Pradesh'"
$content = $content -replace "400076", "452010"
$content = $content -replace "Hiranandani Hospital", "Aurbindo Hospital"
$content = $content -replace "R City Mall", "Phoenix Citadel Mall"
$content = $content -replace "Powai Lake", "TCS Square"
$content = $content -replace "Galleria Market", "Bapat Square Market"

# Prop 5: Stanza Living Riga House
$content = $content -replace "Symbiosis University", "Medicaps University"
$content = $content -replace "Cozy Room in Student House - Viman Nagar, Pune", "Stanza Living Riga House - Mahalaxmi Nagar"
$content = $content -replace "Viman Nagar, Near Phoenix Mall", "Mahalaxmi Nagar"
$content = $content -replace "'Pune'", "'Indore'"
$content = $content -replace "411014", "452010"
$content = $content -replace "Phoenix Marketcity", "Mangal City Mall"
$content = $content -replace "Pune Airport", "Indore Airport (IDR)"
$content = $content -replace "Aga Khan Palace", "Khajrana Ganesh Temple"
$content = $content -replace "Inox Multiplex", "TI Mall"

# Prop 6: Apple Blossom Shelters
$content = $content -replace "IIT Madras", "Holkar Science College"
$content = $content -replace "Modern Student Residence - Guindy, Chennai", "Apple Blossom Shelters - Scheme 78"
$content = $content -replace "Guindy, Near Holkar Science College", "Scheme No 78, Vijay Nagar"
$content = $content -replace "'Chennai'", "'Indore'"
$content = $content -replace "'Tamil Nadu'", "'Madhya Pradesh'"
$content = $content -replace "600025", "452010"
$content = $content -replace "Anna University", "New Digamber Public School"
$content = $content -replace "Guindy National Park", "Brilliant Convention Centre"
$content = $content -replace "Phoenix Marketcity Chennai", "C21 Mall"
$content = $content -replace "Guindy Railway Station", "Indore Junction"
$content = $content -replace "Apollo Hospital", "Medanta Hospital"

Set-Content $propFile $content -NoNewline
Write-Host "Properties successfully updated to Indore!"

$configFile = "c:\Users\HP\WebstormProjects\studentstay\app\src\config.ts"
$configContent = Get-Content $configFile -Raw
$configContent = $configContent -replace "Stutel India", "Stutel Indore"
$configContent = $configContent -replace 'brandSubname: "India"', 'brandSubname: "Indore"'
$configContent = $configContent -replace "Student Accommodation India", "Student Accommodation Indore"
$configContent = $configContent -replace "Student Home in India", "Student Home in Indore"
$configContent = $configContent -replace "across Delhi, Mumbai, Bangalore, Pune, Chennai", "across Vijay Nagar, Bhawarkua, Palasia, and MR 10"
$configContent = $configContent -replace "STUDENT ACCOMMODATION INDIA", "STUDENT ACCOMMODATION INDORE"
Set-Content $configFile $configContent -NoNewline
Write-Host "Config successfully localized to Indore!"
