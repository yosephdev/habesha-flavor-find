import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CalendarDays, Search } from "lucide-react";
import { Helmet } from "react-helmet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Enhanced blog posts data with more realistic content and details
const allBlogPosts = [
  {
    id: 1,
    title: "How to Make Perfect Injera at Home",
    excerpt: "Learn the secrets to making authentic, tangy injera with the perfect texture. Our detailed guide walks you through the fermentation process and cooking techniques.",
    content: "Injera is the staple bread of Ethiopia and Eritrea. It's a sourdough flatbread with a unique, slightly spongy texture. The secret to authentic injera is using teff flour and allowing proper fermentation...\n\nThe key to perfect injera lies in the fermentation process. Traditional Ethiopian injera starts with making ersho, a fermentation starter similar to sourdough starter. Mix teff flour with water in a 1:1.5 ratio and let it ferment for 3-4 days in a warm place. The mixture should bubble and develop a distinctly sour smell.\n\nOnce properly fermented, thin the batter with water until it reaches the consistency of crepe batter. Heat a non-stick pan or traditional mitad to medium-high heat. Pour the batter in a circular motion starting from the outside and working inward. Cover and cook for 2-3 minutes until bubbles form on the surface and the edges begin to curl up.\n\nThe perfect injera should be soft, slightly tangy, and have a consistent 'eyes' pattern on the surface from the fermentation bubbles. Serve immediately or stack and wrap in a clean cloth to keep warm.",
    image: "/images/injera-making.png",
    date: "March 15, 2023",
    author: "Tigist Haile",
    slug: "perfect-injera-recipe",
    category: "Recipes"
  },
  {
    id: 2,
    title: "The History of Ethiopian Coffee Ceremonies",
    excerpt: "Discover the cultural significance and historical origins of Ethiopia's renowned coffee ceremony, a tradition that dates back centuries and remains central to Ethiopian social life.",
    content: "The Ethiopian coffee ceremony is a central part of Ethiopian social and cultural life. It represents hospitality, respect, and friendship. The ceremony involves roasting coffee beans, grinding them, and brewing the coffee in a special pot called a jebena...\n\nEthiopia is widely considered the birthplace of coffee, with the legend of Kaldi the goat herder discovering coffee beans when his goats became energetic after eating certain berries. The traditional coffee ceremony has been practiced for centuries and is considered a mark of respect and welcome.\n\nThe full ceremony can last 2-3 hours and traditionally involves three rounds of coffee: Abol (the first round), Tona (the second round), and Baraka (the blessing). The hostess begins by spreading fresh grass or flowers on the floor and burning incense to ward off evil spirits. Green coffee beans are washed and then roasted in a flat pan over hot coals. The aromatic roasted beans are ground with a mukecha (wooden pestle) and zenezena (wooden mortar). \n\nThe ground coffee is then added to the jebena with water and brought to a boil. When ready, it's poured from a height of one foot into small cups without stopping the flow, requiring considerable skill. The coffee is typically served with popcorn, bread, or small snacks.\n\nThis ceremony is more than just preparing coffee—it's a time for discussion, reflection, and connecting with family and community.",
    image: "/images/coffee-ceremony.png",
    date: "April 2, 2023",
    author: "Solomon Tesfaye",
    slug: "ethiopian-coffee-ceremony-history",
    category: "Culture"
  },
  {
    id: 3,
    title: "5 Essential Ethiopian Spices Every Kitchen Needs",
    excerpt: "Explore the foundational spices that give Ethiopian cuisine its distinctive and delicious flavor profile, from the fiery berbere to the aromatic korerima.",
    content: "Ethiopian cuisine is known for its complex, aromatic spice blends. These five essential spices—berbere, mitmita, korerima, koseret, and bessobela—form the backbone of Ethiopian cooking...\n\n1. Berbere: This bright red spice blend is the cornerstone of Ethiopian cooking. It combines chili peppers with upwards of 20 different spices including fenugreek, ginger, garlic, cardamom, cinnamon, and cloves. The result is a complex, warm, and moderately spicy flavor profile that's central to dishes like Doro Wat (spicy chicken stew) and Misir Wat (spiced red lentils).\n\n2. Mitmita: While berbere is the everyday spice blend, mitmita brings the heat. This fiery orange-red powder combines African bird's eye chilies with cardamom seeds, cloves, and salt. It's traditionally served with raw or rare meat dishes like kitfo (Ethiopian steak tartare) and is also used to make awaze, a spicy paste.\n\n3. Korerima (Ethiopian Cardamom): These dark, dried seed pods have a complex flavor that's simultaneously smoky, citrusy, and nutty. Unlike Indian cardamom, korerima has a more robust flavor profile that stands up well to long cooking times in stews and sauces.\n\n4. Koseret: This herb has a flavor profile similar to a combination of thyme and oregano. Dried koseret leaves are essential for flavoring clarified butter (niter kibbeh) and are also used in berbere blends.\n\n5. Bessobela (Ethiopian Sacred Basil): Different from both sweet basil and Thai basil, this herb has menthol notes and is used primarily in spiced clarified butter and in certain stews. It adds a distinctive aroma that's immediately recognizable in Ethiopian cuisine.\n\nThese spices are what give Ethiopian food its unmistakable flavor. While you can purchase pre-made blends, making your own ensures the freshest, most authentic taste.",
    image: "/images/ethiopian-spices.png",
    date: "May 10, 2023",
    author: "Makeda Abebe",
    slug: "essential-ethiopian-spices",
    category: "Food"
  },
  {
    id: 4,
    title: "Celebrating Timkat: Ethiopia's Colorful Epiphany Festival",
    excerpt: "Experience the vibrant traditions and spiritual significance of Timkat, one of Ethiopia's most important religious celebrations that transforms cities with color and ceremony.",
    content: "Timkat, meaning 'baptism' in Amharic, is the Ethiopian Orthodox celebration of Epiphany. It commemorates the baptism of Jesus in the Jordan River and is one of Ethiopia's most colorful festivals...\n\nTimkat is celebrated on January 19th (or January 20th in leap years), corresponding to the 10th day of Terr in the Ethiopian calendar. The festivities actually begin the afternoon before, on what is known as Ketera, when priests from each church carry their tabots (replicas of the Ark of the Covenant) wrapped in rich fabrics on their heads in a solemn procession to a nearby body of water.\n\nThe tabots rest overnight near the water, with the faithful keeping vigil through the night with prayers and traditional church music. The next morning at dawn, the main Timkat ceremony begins. A senior priest blesses the water and sprinkles it on participants, symbolically renewing their baptismal vows. In some places, particularly enthusiastic celebrants may fully immerse themselves in the water.\n\nAfter the blessing ceremony, the tabots are paraded back to their churches amid singing, dancing, and drumming. The streets come alive with colorful processions as people dressed in their finest white traditional clothes (habesha kemis for women and gabi for men) follow the procession. Young men perform acrobatic dances while others play traditional instruments like kebero drums and sistras.\n\nTimkat is particularly spectacular in cities like Gondar and Lalibela. In Gondar, the ceremonies take place at the historic Fasilides Bath, a stone pool that is filled with water just for the occasion. In Addis Ababa, Jan Meda is the main celebration site.\n\nFor visitors, Timkat offers a unique opportunity to witness Ethiopian Orthodox Christianity's deep cultural roots and the joyous community spirit that makes Ethiopian festivals so special.",
    image: "/images/timkat-festival.png",
    date: "January 25, 2023",
    author: "Solomon Tesfaye",
    slug: "timkat-festival-ethiopia",
    category: "Culture"
  },
  {
    id: 5,
    title: "How to Prepare Authentic Doro Wat at Home",
    excerpt: "Master the art of making Ethiopia's national dish with this step-by-step recipe for spicy chicken stew that delivers rich, complex flavors with each bite.",
    content: "Doro Wat is a spicy chicken stew that is considered Ethiopia's national dish. This rich, complex dish features tender chicken simmered in a berbere-spiced sauce...\n\nIngredients:\n- 2 lbs chicken legs and thighs, skin removed\n- 4 tbsp niter kibbeh (Ethiopian spiced clarified butter)\n- 3 large red onions, finely minced\n- 6 cloves garlic, minced\n- 2 tbsp ginger, minced\n- 1/4 cup berbere spice blend (adjust to your spice preference)\n- 1/2 cup tomato paste\n- 1 cup chicken stock\n- 4 hard-boiled eggs, peeled\n- 1 tbsp kosher salt (or to taste)\n- Fresh lemon juice from 1 lemon\n\nInstructions:\n\n1. Begin by preparing the base: In a large, heavy-bottomed pot, dry cook the finely minced onions over medium-low heat, stirring frequently for about 20-25 minutes until they become deeply caramelized and almost paste-like. This slow cooking process is crucial for developing the deep flavors of authentic Doro Wat.\n\n2. Add the niter kibbeh, garlic, and ginger to the caramelized onions and continue cooking for 5 minutes until fragrant.\n\n3. Stir in the berbere spice blend and cook for another 3-5 minutes, allowing the spices to bloom in the fat. The mixture should be thick and aromatic.\n\n4. Add the tomato paste and cook for 2 minutes, then slowly pour in the chicken stock while stirring to create a smooth sauce.\n\n5. Season the chicken pieces with salt and add them to the sauce, making sure they're well-coated. Reduce heat to low, cover, and simmer for about 45-55 minutes until the chicken is very tender and nearly falling off the bone.\n\n6. Make small incisions in the hard-boiled eggs and gently add them to the stew during the last 10 minutes of cooking, allowing them to absorb the flavors.\n\n7. Finish with fresh lemon juice just before serving.\n\nTraditionally, Doro Wat is served family-style on a large piece of injera, with additional rolled injera on the side for scooping up the stew. The key to exceptional Doro Wat is patience – allowing the onions to properly caramelize and giving the stew time to develop its rich, complex flavors.",
    image: "/images/doro-wat.png",
    date: "June 5, 2023",
    author: "Tigist Haile",
    slug: "authentic-doro-wat-recipe",
    category: "Recipes"
  },
  {
    id: 6,
    title: "Ethiopian Textiles: The Art and Symbolism of Traditional Fabrics",
    excerpt: "Explore the intricate patterns and cultural significance behind Ethiopia's renowned textile traditions, from the delicate cotton of habesha kemis to bold geometric patterns.",
    content: "Ethiopian textiles are renowned for their intricate patterns, vibrant colors, and cultural significance. From the delicate white cotton of traditional habesha kemis dresses to the bold geometric patterns of handwoven gabbis...\n\nEthiopian textile traditions date back thousands of years, with distinctive regional styles that reflect the country's diverse cultural landscape. The art of cotton spinning and weaving has been practiced since ancient times, and traditional textile production remains an important cultural practice and source of livelihood today.\n\nThe habesha kemis, the traditional dress worn by Ethiopian women, exemplifies the country's textile artistry. This ankle-length dress typically features a white cotton base adorned with intricate embroidery called tibeb along the neckline, sleeves, and hem. The patterns and colors of the tibeb often indicate the wearer's regional origin, social status, or the occasion for which the dress is worn.\n\nFor men, the traditional gabi (a thick cotton wrap) and netela (a lighter shawl) are staples of Ethiopian attire. These are often adorned with colorful borders that can signify everything from marital status to regional identity. The most prestigious gabi, known as jano, features a thick striped pattern and traditionally was presented to warriors and respected elders.\n\nEach region of Ethiopia has developed distinctive weaving techniques and patterns. In the northern highlands, particularly around Gondar and Tigray, weavers create intricate cross patterns and geometric designs in vibrant colors. The Dorze people of southern Ethiopia are especially renowned for their fine cotton weaving, creating fabric so tightly woven it can hold water.\n\nSymbolism is deeply embedded in Ethiopian textiles. Colors carry specific meanings: red often represents sacrifice and heroism, white symbolizes peace and purity, while black can signify fertility or hardship depending on context. Geometric patterns also have specific cultural meanings, from representations of unity and strength to connections with the natural world.\n\nToday, Ethiopian textile traditions face both challenges and opportunities. While industrialization has introduced cheaper alternatives, there's also growing international appreciation for the craftsmanship of hand-woven Ethiopian fabrics. Social enterprises and fashion designers are working with traditional weavers to create contemporary pieces that honor these ancient techniques while creating sustainable livelihoods.",
    image: "/images/traditional-food.png",
    date: "July 12, 2023",
    author: "Makeda Abebe",
    slug: "ethiopian-textiles-art-symbolism",
    category: "Culture"
  },
  {
    id: 7,
    title: "The Art of Making Traditional Ethiopian Tej (Honey Wine)",
    excerpt: "Learn how to brew this ancient Ethiopian honey wine at home using traditional methods and ingredients for an authentic taste experience.",
    content: "Tej is Ethiopia's ancient honey wine, similar to mead but with its own distinct character thanks to the addition of gesho, a native buckthorn that acts as a bittering agent...\n\nTej has been brewed in Ethiopia for thousands of years and holds significant cultural importance. It's traditionally served during celebrations and holidays in special flask-like containers called berele, which have round bottoms and long narrow necks.\n\nMaking authentic tej at home requires patience but rewards you with a unique beverage that connects you to Ethiopian culinary traditions. Here's how to prepare it:\n\nIngredients:\n- 3 pounds raw, unfiltered honey\n- 1 gallon filtered water\n- 2 ounces dried gesho stems (available at Ethiopian markets or online)\n- 1 ounce gesho leaves (optional for additional complexity)\n\nEquipment:\n- Large food-grade fermentation container (glass or food-grade plastic)\n- Airlock or clean cloth for covering\n- Siphon tube for bottling\n- Bottles with caps or corks\n\nInstructions:\n\n1. Mix the honey with 3 quarts of water in a large pot. Heat gently to dissolve the honey, but do not boil as this will affect the flavor and kill beneficial wild yeasts.\n\n2. In a separate pot, simmer the gesho stems and leaves in the remaining quart of water for about 10 minutes.\n\n3. Strain the gesho liquid into your fermentation container, then add the honey water mixture. Stir vigorously to incorporate oxygen.\n\n4. Cover the container with a clean cloth secured with a rubber band or use an airlock system if you have one.\n\n5. Place in a warm, dark location (around 70-75°F) for fermentation.\n\n6. Stir daily for the first week to incorporate oxygen and prevent mold formation.\n\n7. After the first week, allow the tej to continue fermenting undisturbed for 2-4 weeks. Traditional tej ferments for about 21 days.\n\n8. When fermentation slows (fewer bubbles), taste the tej. It should be sweet with a slight tartness and the distinctive flavor from the gesho.\n\n9. When you're satisfied with the flavor, siphon the tej into bottles, leaving any sediment behind.\n\n10. Age bottled tej for at least a week before drinking, though traditional tej is often enjoyed young.\n\nThe finished tej should have an alcohol content of approximately 7-14% depending on fermentation time. Traditional tej tends to be quite sweet, but longer fermentation will produce a drier wine.\n\nServe tej at room temperature in berele glasses if you have them, or in small wine glasses. It pairs beautifully with spicy Ethiopian dishes, helping to cool the palate between bites.",
    image: "/images/traditional-food.png",
    date: "August 18, 2023",
    author: "Dawit Alemu",
    slug: "traditional-ethiopian-tej-recipe",
    category: "Recipes"
  },
  {
    id: 8,
    title: "Ethiopian New Year: Celebrating Enkutatash",
    excerpt: "Discover how Ethiopians celebrate their unique New Year, Enkutatash, which falls on September 11th and marks the end of the rainy season with flowers, song, and festive traditions.",
    content: "Enkutatash, meaning 'gift of jewels' in Amharic, is the celebration of Ethiopian New Year, which falls on September 11th (or September 12th during leap years) according to the Ethiopian calendar...\n\nThe Ethiopian calendar, which is based on the ancient Coptic calendar, is approximately seven to eight years behind the Gregorian calendar used in most of the world. This calendar has 13 months – 12 months of 30 days each and a final month of 5 days (or 6 during leap years).\n\nThe name Enkutatash originates from a story dating back to the Queen of Sheba. According to tradition, when the Queen returned to Ethiopia from her famous visit to King Solomon in Jerusalem, her chiefs welcomed her with enkuta (jewels) to replenish her treasury that had been depleted from the journey.\n\nEnkutatash coincides with the end of the heavy rainy season, resulting in sunny days adorned with yellow daisies (adey abeba) that blanket the highlands. This natural phenomenon adds to the festivity, symbolizing hope and the promise of a bright new year.\n\nPreparations for Enkutatash begin days in advance. Families thoroughly clean their homes and prepare special foods and drinks. Children gather flowers to make bouquets, while new clothes are purchased for the occasion.\n\nOn New Year's day, families dress in traditional clothes and gather for a coffee ceremony and feast. Typical dishes include doro wat (spicy chicken stew), various wats (stews) served with injera, and kitfo (minced raw beef seasoned with herbs and spices). Tej (honey wine) and tella (home-brewed beer) are the traditional beverages served.\n\nA unique tradition during Enkutatash involves young girls dressed in new clothes singing songs from house to house, while boys present handmade paintings and receive bread or money in return. The celebration continues with church services offering prayers and blessings for the year ahead.\n\nIn contemporary Ethiopia, particularly in urban areas, Enkutatash is also marked with modern celebrations including concerts and public events. For Ethiopians in the diaspora, Enkutatash provides an important connection to their heritage and an opportunity to come together as a community.\n\nThe holiday exemplifies the blend of historical significance, religious reverence, and natural beauty that characterizes many Ethiopian celebrations – a time of renewal, hope, and community bonding.",
    image: "/images/habesha-culture.png",
    date: "September 8, 2023",
    author: "Solomon Tesfaye",
    slug: "ethiopian-new-year-enkutatash",
    category: "Culture"
  },
  {
    id: 9,
    title: "Vegetarian Ethiopian Feast: Essential Dishes and Techniques",
    excerpt: "Create a complete Ethiopian vegetarian spread with these traditional dishes that showcase the rich, complex flavors of Ethiopian cuisine without meat.",
    content: "Ethiopian cuisine offers one of the world's most flavorful and satisfying vegetarian traditions. During fasting periods, which Orthodox Ethiopians observe for more than 200 days a year, no animal products are consumed. This has led to a rich repertoire of entirely plant-based dishes that are far from an afterthought – they're celebrated specialties in their own right...\n\nHere's how to prepare five essential dishes for a complete Ethiopian vegetarian feast:\n\n1. Misir Wat (Spiced Red Lentils)\nIngredients:\n- 2 cups red lentils, rinsed\n- 1 large red onion, finely chopped\n- 4 tbsp niter kibbeh (or use olive oil for vegan version)\n- 3 cloves garlic, minced\n- 1 tbsp ginger, minced\n- 2-3 tbsp berbere spice blend\n- 1 tbsp tomato paste\n- 3-4 cups water\n- Salt to taste\n\nDirections: Sauté onion until golden brown and soft (about 15 minutes), add garlic and ginger for 2 minutes, then berbere and tomato paste for another 2 minutes. Add lentils and water, simmer for 25-30 minutes until creamy, stirring occasionally and adding water if needed. Season with salt.\n\n2. Gomen (Collard Greens)\nIngredients:\n- 2 bunches collard greens, chopped\n- 1 red onion, sliced\n- 3 cloves garlic, minced\n- 1 inch ginger, minced\n- 2 tbsp olive oil\n- 1 jalapeño, seeded and minced (optional)\n- 1/2 lemon, juiced\n- Salt to taste\n\nDirections: Heat oil, sauté onions until translucent, add garlic, ginger and jalapeño for 2 minutes. Add collards and 1/4 cup water, cover and steam for 10-15 minutes until tender. Finish with lemon juice and salt.\n\n3. Atakilt Wat (Cabbage, Carrots and Potatoes)\nIngredients:\n- 1/2 cabbage, chopped\n- 3 carrots, sliced\n- 3 potatoes, cubed\n- 1 onion, sliced\n- 3 cloves garlic, minced\n- 1 tbsp ginger, minced\n- 3 tbsp olive oil or niter kibbeh\n- 1 tsp turmeric\n- 1/2 tsp cumin\n- Salt and pepper to taste\n\nDirections: Heat oil, sauté onions until golden, add garlic, ginger, turmeric and cumin. Add potatoes and 1/4 cup water, cook 10 minutes, then add carrots and cabbage. Cover and cook 15 minutes until vegetables are tender but not mushy.\n\n4. Shiro Wat (Spiced Chickpea Flour Stew)\nIngredients:\n- 1 cup shiro powder (ground chickpeas and spices)\n- 1 red onion, finely minced\n- 3 cloves garlic, minced\n- 2 tbsp olive oil or niter kibbeh\n- 1 tomato, chopped\n- 3 cups water\n- Salt to taste\n\nDirections: Sauté onion until golden brown, add garlic for 2 minutes. Add tomato and cook for 3 minutes. Whisk in shiro powder and water gradually to avoid lumps. Simmer on low heat for 15-20 minutes, stirring frequently until thick and smooth.\n\n5. Injera\nTraditional injera requires teff flour and a long fermentation process. For a quicker version:\nIngredients:\n- 2 cups teff flour\n- 1 cup all-purpose flour\n- 1 tsp baking soda\n- 3 cups club soda\n- 1/2 cup sourdough starter (if available)\n\nDirections: Mix all ingredients into a thin batter. Let rest for 1-2 hours. Heat a non-stick pan, pour batter in a spiral from outside in. Cover and cook until bubbles form and top is set (don't flip).\n\nArrange all dishes on a large platter lined with injera, with additional rolled injera on the side. Traditionally, meals are eaten with the right hand, tearing pieces of injera to scoop up the various dishes.\n\nThe combination of these dishes creates a harmonious meal with complementary flavors, textures, and nutrients – a testament to the sophistication of Ethiopia's plant-based culinary tradition.",
    image: "/images/cultural-celebration.png",
    date: "October 20, 2023",
    author: "Tigist Haile",
    slug: "ethiopian-vegetarian-feast-guide",
    category: "Recipes"
  },
  {
    id: 10,
    title: "The Sacred Art of Ethiopian Orthodox Iconography",
    excerpt: "Discover the rich tradition of Ethiopian religious art, from ancient illuminated manuscripts to the distinctive style of Orthodox Christian icons that adorn churches throughout the country.",
    content: "Ethiopian Orthodox icons, known as 'tabot' or sacred tablets, represent one of the world's oldest continuous traditions of Christian art, dating back to the 4th century when Ethiopia adopted Christianity as its state religion...\n\nEthiopian religious art stands apart from other Orthodox traditions with its distinctive style that blends Byzantine influences with indigenous African artistic elements. While sharing theological roots with Eastern Orthodox iconography, Ethiopian sacred art is characterized by bright colors, stylized figures with large almond-shaped eyes, and flattened perspective.\n\nThe creation of these icons is considered a spiritual discipline. Traditionally, artists undergo rigorous training not only in technique but also in theology and spirituality. Many are monks or priests who approach the work as a form of prayer and devotion rather than merely artistic expression.\n\nEthiopian icons feature common Christian subjects such as the Virgin Mary and Child (often depicted with distinctly Ethiopian features), saints, biblical narratives, and scenes from Ethiopian religious history. St. George, Ethiopia's patron saint, is frequently represented slaying a dragon. Another popular subject is the Nine Saints, Syrian missionaries who helped spread Christianity throughout Ethiopia in the 5th century.\n\nWhat makes Ethiopian iconography particularly unique is its incorporation of specifically Ethiopian elements and stories. The Queen of Sheba (believed in Ethiopian tradition to have borne King Solomon's son, who became Emperor Menelik I) appears in many works. The Kebra Nagast (Glory of Kings), Ethiopia's national epic, provides themes not found in Western or Eastern Orthodox art.\n\nThe materials used in traditional Ethiopian icons reflect the resourcefulness of artists working in sometimes isolated regions. Paintings are typically created on wood panels or cloth attached to wood, using natural pigments bound with gum arabic or egg tempera. Gold leaf highlights important elements like halos and divine light.\n\nEthiopian illuminated manuscripts represent another important dimension of this sacred art tradition. The most famous are the Garima Gospels, which carbon dating suggests may be the earliest known Christian manuscripts in existence, possibly dating to the 4th-6th centuries.\n\nToday, Ethiopian iconography faces both challenges and opportunities. The traditional methods and materials are increasingly difficult to maintain in a changing world, but there's also growing international recognition of this unique artistic heritage. Museums worldwide now collect Ethiopian sacred art, and contemporary Ethiopian artists continue to work within this tradition while sometimes introducing modern elements.\n\nFor visitors to Ethiopia, the ancient rock-hewn churches of Lalibela and the monasteries of Lake Tana offer extraordinary opportunities to see these sacred works in their intended religious context, where they continue to serve their original purpose of connecting worshippers to divine mysteries.",
    image: "/images/coffee-ceremony.png",
    date: "November 15, 2023",
    author: "Solomon Tesfaye",
    slug: "ethiopian-orthodox-iconography",
    category: "Culture"
  },
  {
    id: 11,
    title: "Modern Ethiopian Fusion: Reimagining Traditional Flavors",
    excerpt: "Explore how Ethiopian chefs around the world are creating innovative fusion dishes that honor traditional flavors while embracing new techniques and ingredients.",
    content: "Ethiopian cuisine is experiencing an exciting evolution as chefs around the world blend traditional flavors and techniques with global influences, creating innovative dishes that honor their heritage while pushing culinary boundaries...\n\nThis modern Ethiopian fusion movement is particularly vibrant in diaspora communities across the United States, Europe, and Australia, where Ethiopian chefs have access to diverse ingredients and are influenced by multiple culinary traditions.\n\nOne pioneering approach involves applying Ethiopian flavor profiles to non-Ethiopian formats. For example, berbere-spiced risotto combines the iconic Ethiopian spice blend with the creamy Italian rice dish, creating a cross-cultural experience that highlights the aromatic complexity of berbere. Similarly, injera tacos featuring misir wat (spiced red lentils) or doro wat (chicken stew) merge Ethiopian fillings with Mexican presentation for a hand-held treat that maintains authentic flavors.\n\nAnother trend is reimagining Ethiopian classics with contemporary techniques. Chefs are using modern cooking methods like sous vide to prepare kitfo (traditionally raw spiced beef), allowing precise temperature control while maintaining the dish's essential character. Deconstructed Ethiopian platters present individual components of traditional combination meals in artistic presentations that highlight each element.\n\nIngredient substitutions and additions create exciting new possibilities while accommodating dietary preferences. Jackfruit doro wat provides a plant-based version of the classic chicken stew that captures its rich flavors and textures. Teff flour pancakes topped with Ethiopian-spiced maple syrup offer a breakfast fusion that introduces Ethiopian flavors in a familiar format.\n\nBeverages are also part of this creative evolution. Ethiopian coffee ceremonies inspire craft cocktails infused with Ethiopian spices, while tej (honey wine) is being incorporated into modern mixology. Some innovative establishments are even aging spirits in barrels that previously held tej to impart its unique flavor profile.\n\nSome standout examples of Ethiopian fusion include:\n\n1. Berbere-Crusted Salmon with Injera Crisps: The iconic Ethiopian spice blend forms a flavorful crust on perfectly cooked salmon, served with crispy injera chips and a lemon-yogurt sauce.\n\n2. Ethiopian Spice-Rubbed Burgers: Ground beef patties enhanced with mitmita, Ethiopian herbs, and garlic, topped with ayib (Ethiopian cottage cheese) and caramelized onions on a teff-blend bun.\n\n3. Chocolate-Berbere Truffles: Dark chocolate ganache infused with a hint of berbere spice for complexity, offering a surprising and sophisticated flavor combination.\n\n4. Teff Gnocchi with Niter Kibbeh Sage Sauce: These nourishing dumplings made with Ethiopia's ancient grain are dressed in a sauce featuring the distinctive spiced clarified butter central to Ethiopian cooking.\n\n5. Ethiopian-Spiced Roasted Vegetable Grain Bowls: Modern health-focused meals featuring quinoa or other grains topped with vegetables roasted with berbere or mitmita, finished with traditional Ethiopian accompaniments.\n\nWhile some purists may question these innovations, fusion cuisine often plays an important role in preserving culinary heritage by introducing it to new audiences in accessible forms. The most successful Ethiopian fusion maintains respect for the essential elements of Ethiopian cuisine—its complex spice blends, its communal dining traditions, and its balance of flavors—while embracing creativity and cross-cultural inspiration.",
    image: "/images/injera-making.png",
    date: "December 7, 2023",
    author: "Makeda Abebe",
    slug: "modern-ethiopian-fusion-cuisine",
    category: "Food"
  },
  {
    id: 12,
    title: "The Healing Powers of Ethiopian Spices and Herbs",
    excerpt: "Discover the traditional medicinal uses of common Ethiopian culinary ingredients and how modern science is validating many of these ancient health practices.",
    content: "In Ethiopian culture, the distinction between food, medicine, and spiritual practice has traditionally been less rigid than in Western traditions. Many of the spices and herbs that give Ethiopian cuisine its distinctive character have long been valued for their medicinal properties...\n\nThis rich tradition of plant-based healing represents a sophisticated understanding of nature's pharmacy that developed over thousands of years. Today, modern scientific research is beginning to validate many of these traditional uses, revealing the powerful bioactive compounds behind their effectiveness.\n\nHere are some key Ethiopian spices and herbs with notable health benefits:\n\n1. Berbere: This complex spice blend typically contains anti-inflammatory agents like ginger and turmeric. The capsaicin in its chili peppers can boost metabolism and act as a natural pain reliever by depleting substance P, a pain neurotransmitter.\n\n2. Korerima (Ethiopian Cardamom): Traditional Ethiopian medicine uses korerima to treat digestive problems, which aligns with scientific findings that cardamom can relieve indigestion, prevent stomach ulcers, and fight H. pylori bacteria.\n\n3. Koseret: This herb, similar to oregano, contains carvacrol and thymol, compounds with proven antimicrobial properties. In Ethiopian traditional medicine, it's used to treat respiratory infections and intestinal parasites.\n\n4. Bessobela (Ethiopian Sacred Basil): Similar to holy basil (tulsi) in Ayurvedic medicine, bessobela is used in Ethiopia to treat colds, coughs, and fevers. Science confirms that various basil species contain compounds with antiviral and antibacterial properties.\n\n5. Fenugreek: A common ingredient in berbere and other Ethiopian blends, fenugreek has been shown to help regulate blood sugar levels and is traditionally used to stimulate milk production in nursing mothers.\n\n6. Ajwain (Ethiopian Thyme): Used for treating respiratory conditions and digestive problems in Ethiopian medicine, modern research confirms its thymol content has antispasmodic properties that can relieve coughs and digestive discomfort.\n\n7. Rue (Tenadam): While primarily used as culinary herb, rue is employed medicinally to treat skin conditions, eye problems, and as a natural insect repellent.\n\n8. Ethiopian Flaxseed (Telba): Consumed as a nutritious porridge, telba provides omega-3 fatty acids and is traditionally used for digestive health and to reduce inflammation.\n\n9. Black Cumin (Tikur Azmud): These small seeds are valued for treating respiratory conditions, boosting immunity, and regulating blood pressure. Recent studies have identified thymoquinone in black cumin as having significant antioxidant, anti-inflammatory, and anticancer properties.\n\nThe preparation methods in Ethiopian traditional medicine are as important as the ingredients themselves. Many remedies involve specific combinations of herbs and spices, precise preparation techniques, and are often accompanied by spiritual practices.\n\nFor digestive issues, a tea made from toasted fenugreek seeds and koseret leaves is a common remedy. For colds and respiratory problems, a chest rub might be prepared using warming spices like ginger and black seed oil. Wound healing often involves poultices of ground herbs applied directly to the affected area.\n\nWhile these traditional remedies show promise and have centuries of empirical use supporting them, it's always important to consult healthcare professionals before using any herbs or spices for medicinal purposes, particularly for serious conditions or if you're taking prescription medications that might interact with these natural compounds.",
    image: "/images/ethiopian-spices.png",
    date: "January 18, 2024",
    author: "Dawit Alemu",
    slug: "ethiopian-spices-medicinal-properties",
    category: "Food"
  }
];

const SignatureDishes = () => (
  <section className="py-16">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Signature Dishes: A Culinary Guide for the Curious Palate</h2>
        <p className="text-lg text-gray-600 mt-2">This guide introduces users to the most popular and culturally significant dishes, helping them order with confidence.</p>
      </div>
      <div className="space-y-12">
        <div>
          <h3 className="text-2xl font-semibold mb-4">Wots (Rich, Slow-Simmered Stews)</h3>
          <p className="text-gray-700 mb-4">Wot (or tsebhi in Eritrea) refers to the rich, slow-simmered stews that are a centerpiece of the cuisine.</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li><strong>Doro Wat:</strong> Widely considered the national dish of Ethiopia, Doro Wat is a luxurious and spicy chicken stew. It is a labor of love, prepared by slowly caramelizing a large quantity of onions before adding berbere, niter kibbeh, and chicken pieces. Traditionally served with a hard-boiled egg nestled in the rich sauce, it is a celebratory dish reserved for special occasions and family gatherings.</li>
            <li><strong>Misir Wot:</strong> A staple vegetarian dish, this is a hearty and flavorful red lentil stew seasoned generously with berbere and other spices.</li>
            <li><strong>Key Wot:</strong> A spicy red stew, similar in preparation to Doro Wat, but made with beef or lamb cubes.</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-4">Tibs (Sautéed & Stir-Fried Delights)</h3>
          <p className="text-gray-700">Tibs is a highly versatile and popular dish consisting of meat (beef, lamb, or goat) stir-fried or sautéed with onions, jalapeños, and often rosemary. It can be prepared in various styles, from dry (derek tibs) to saucy, and can be seasoned to be either mild or intensely spicy. It is a quick-cooking dish that serves as a perfect introduction to the cuisine's core flavors.</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-4">Kitfo (A Celebratory Delicacy)</h3>
          <p className="text-gray-700">Held in high regard and often served at holidays and celebrations like Meskel, Kitfo is a dish originating from the Gurage people. It consists of minced raw beef marinated in mitmita and warm niter kibbeh. For those wary of raw meat, a lightly cooked version called kitfo leb leb is also common. It is frequently served with ayibe, a mild, crumbly cheese that helps balance the spice, and gomen (stewed collard greens).</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-4">Beyaynetu (The Vegetarian & Vegan Platter)</h3>
          <p className="text-gray-700">Beyaynetu translates to "a bit of everything" and is the quintessential vegetarian or vegan combination platter. It is a vibrant, colorful mosaic of various vegetable and legume stews arranged on a large sheet of injera. Common components include Misir Wot (red lentils), Kik Alicha (mild yellow split pea stew), Gomen (collard greens), Shiro Wot (chickpea stew), and various salads. It is an excellent way to sample a wide range of flavors in a single meal.</p>
        </div>
      </div>
      <div className="mt-12">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Dish Name</TableHead>
              <TableHead>Main Ingredients</TableHead>
              <TableHead>Flavor Profile</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>One-Line Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Doro Wat</TableCell>
              <TableCell>Chicken, Onion, Berbere, Niter Kibbeh, Egg</TableCell>
              <TableCell>Spicy & Rich</TableCell>
              <TableCell>Meat</TableCell>
              <TableCell>The iconic, slow-cooked spicy chicken stew, often considered Ethiopia's national dish.</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Kitfo</TableCell>
              <TableCell>Minced Raw Beef, Mitmita, Niter Kibbeh</TableCell>
              <TableCell>Very Spicy</TableCell>
              <TableCell>Meat</TableCell>
              <TableCell>A celebrated dish of spiced raw beef, served with mild cheese and greens.</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Tibs</TableCell>
              <TableCell>Cubed Beef or Lamb, Onion, Peppers, Rosemary</TableCell>
              <TableCell>Mild to Spicy</TableCell>
              <TableCell>Meat</TableCell>
              <TableCell>A versatile and popular dish of sautéed or stir-fried meat and vegetables.</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Key Wot</TableCell>
              <TableCell>Cubed Beef or Lamb, Onion, Berbere</TableCell>
              <TableCell>Spicy & Rich</TableCell>
              <TableCell>Meat</TableCell>
              <TableCell>A hearty and spicy red meat stew, slow-cooked to perfection.</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Beyaynetu</TableCell>
              <TableCell>Assorted Lentils, Vegetables, Legumes</TableCell>
              <TableCell>Varied (Mild & Spicy)</TableCell>
              <TableCell>Vegan</TableCell>
              <TableCell>A vibrant combination platter of various vegetarian stews, perfect for sampling.</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Misir Wot</TableCell>
              <TableCell>Red Lentils, Onion, Berbere</TableCell>
              <TableCell>Spicy</TableCell>
              <TableCell>Vegan</TableCell>
              <TableCell>A deeply flavorful and satisfying red lentil stew, a vegetarian staple.</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Shiro Wot</TableCell>
              <TableCell>Chickpea or Bean Flour, Berbere</TableCell>
              <TableCell>Mild to Spicy</TableCell>
              <TableCell>Vegan</TableCell>
              <TableCell>A smooth, creamy, and comforting stew made from ground chickpeas or beans.</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  </section>
);

const CoffeeCeremony = () => (
  <section className="py-16 bg-habesha-injera">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">The Coffee Ceremony: A Ritual of Connection</h2>
        <p className="text-lg text-gray-600 mt-2">No exploration of Habesha culture is complete without understanding the coffee ceremony.</p>
      </div>
      <div className="max-w-4xl mx-auto">
        <p className="text-gray-700 mb-4">Ethiopia is the birthplace of coffee, and the ceremony is a time-honored tradition that celebrates community and hospitality. According to legend, a 9th-century goat herder named Kaldi discovered the energizing properties of coffee beans after noticing his goats became spirited after eating berries from a particular tree. Today, the ceremony is a cornerstone of social life, and an invitation to participate is a sign of deep friendship and respect.</p>
        <p className="text-gray-700 mb-6">The ritual is an unhurried and multi-sensory experience, typically performed by a woman of the household. The process involves several distinct steps:</p>
        <ul className="list-decimal pl-6 space-y-4 text-gray-700">
          <li>
            <strong>Preparation:</strong> The ceremony space is prepared by spreading fresh, aromatic grasses and flowers on the floor, and fragrant incense is burned to purify the air.
          </li>
          <li>
            <strong>Roasting:</strong> Green coffee beans are washed and then roasted by hand in a flat pan over an open flame. Once roasted, the pan is passed among the guests so they can savor the rich, aromatic smoke.
          </li>
          <li>
            <strong>Grinding:</strong> The roasted beans are ground using a traditional wooden mortar (mukecha) and pestle (zenezena).
          </li>
          <li>
            <strong>Brewing:</strong> The ground coffee is added to boiling water in a jebena, a traditional black clay coffee pot with a spherical base and long, narrow neck.
          </li>
          <li>
            <strong>Serving:</strong> The coffee is poured in a single, continuous stream from a height into small, handleless cups called finjal. The process is repeated three times, with each round having a progressively lighter strength and its own name: the first is awel (or abol), the second kale'i (or tona), and the third baraka (meaning "to be blessed"). It is customary to drink all three cups. The coffee is often served with a snack, such as popcorn or peanuts.
          </li>
        </ul>
      </div>
    </div>
  </section>
);

const BlogCard = ({ post }: { post: typeof allBlogPosts[0] }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all">
      <div className="aspect-video overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <CardContent className="p-5">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <div className="flex items-center">
            <CalendarDays size={16} className="mr-1" />
            <span>{post.date}</span>
          </div>
          <span className="px-2 py-1 bg-habesha-injera text-habesha-coffee rounded-full text-xs">
            {post.category}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
        <p className="text-gray-600 mb-4">{post.excerpt}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">By {post.author}</span>
          <a 
            href={`/blog/${post.slug}`} 
            className="text-habesha-terracotta hover:text-habesha-berbere font-medium inline-block"
          >
            Read More →
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Get unique categories
  const categories = ["All", ...new Set(allBlogPosts.map(post => post.category))];
  
  // Filter posts based on search and category
  const filteredPosts = allBlogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Helmet>
        <title>Recipes & Blog - HabeshaFlavorFind</title>
        <meta name="description" content="Explore authentic Ethiopian recipes, cultural insights, and food traditions. Learn how to prepare traditional dishes and discover the rich heritage of Ethiopia." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative py-16 md:py-24 bg-cover bg-center" 
               style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('/images/cultural-celebration.png')" }}>
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Recipes & Cultural Insights</h1>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="text-xl text-white mb-8">
                  Discover the rich culinary traditions and cultural heritage of Ethiopia.
                </p>
                
                {/* Search Bar */}
                <div className="relative max-w-md mx-auto">
                  <Input 
                    type="text"
                    placeholder="Search for articles..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/90 text-black placeholder:text-gray-500 h-12"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                </div>
              </div>
            </div>
          </div>
          
          {/* Blog Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              {/* Category Filters */}
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {categories.map((category) => (
                  <Button 
                    key={category}
                    variant={activeCategory === category ? "default" : "outline"}
                    onClick={() => setActiveCategory(category)}
                    className={activeCategory === category ? "bg-habesha-coffee text-white" : ""}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              
              {/* Blog Posts Grid */}
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map(post => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search or category filter to find what you're looking for.
                  </p>
                </div>
              )}
            </div>
          </section>

          <SignatureDishes />
          <CoffeeCeremony />
          
          <Newsletter />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Blog;
