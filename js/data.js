/**
 * FloraScan AI - Comprehensive Agronomic Database & Botanical Knowledge Engine
 * Covers 38 plant disease classes across 14 fruit & vegetable crops.
 */

const PLANT_CLASSES_DB = {
    'Apple___Apple_scab': {
        crop: 'Apple',
        disease: 'Apple Scab',
        pathogen: 'Venturia inaequalis (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'A pervasive fungal disease producing olive-green to velvet black lesions on leaves and dark scabby crusts on fruit, weakening photosynthesis and stunting growth.',
        symptoms: [
            'Olive-brown to velvety dark lesions with feathery borders on upper leaf surfaces',
            'Distorted, crinkled, or yellowing leaves leading to early summer defoliation',
            'Corky, rough olive-black spots on maturing fruit causing cracking'
        ],
        organicTreatments: [
            'Apply Liquid Copper or Sulfur spray at green-tip bud break through petal fall.',
            'Spray Neem Oil (0.5% - 1%) early morning every 7-10 days during damp weather.',
            'Apply Bacillus amyloliquefaciens (Serenade bio-fungicide) during leaf expansion.'
        ],
        chemicalTreatments: [
            'Apply Myclobutanil (Immunox) or Captan 50 WP during primary ascospore release.',
            'Rotate with Mancozeb or Strobilurin (Flint) to prevent resistance build-up.'
        ],
        prevention: [
            'Rake and compost or burn fallen autumn leaves where fungal perithecia overwinter.',
            'Prune tree canopy during dormancy to promote optimal sun penetration and rapid drying.',
            'Plant scab-resistant cultivars such as Honeycrisp, Enterprise, Liberty, or Freedom.'
        ]
    },
    'Apple___Black_rot': {
        crop: 'Apple',
        disease: 'Black Rot (Frogeye Leaf Spot)',
        pathogen: 'Botryosphaeria obtusa (Fungus)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'Causes "frogeye" circular spots on leaves, cankers on branches, and firm sunken black rot rings on fruit as harvest approaches.',
        symptoms: [
            'Circular purple spots on leaves that expand with tan centers ("frogeye" pattern)',
            'Brown rot with concentric alternating light and dark rings on maturing fruit',
            'Rough reddish-brown cankers on bark and twigs causing dieback'
        ],
        organicTreatments: [
            'Prune and burn infected mummified fruit and dead wood during winter dormancy.',
            'Apply copper octanoate (copper soap) sprays during early spring bud break.'
        ],
        chemicalTreatments: [
            'Use Captan or Thiophanate-methyl combined with Mancozeb from bloom through cover sprays.'
        ],
        prevention: [
            'Sanitize pruning shears with 70% isopropyl alcohol between branch cuts.',
            'Maintain tree vigor with balanced soil nutrition; avoid excessive nitrogen.'
        ]
    },
    'Apple___Cedar_apple_rust': {
        crop: 'Apple',
        disease: 'Cedar Apple Rust',
        pathogen: 'Gymnosporangium juniperi-virginianae (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'A heteroecious rust fungus requiring both Eastern red cedar and apple trees to complete its life cycle, creating vivid orange leaf spots.',
        symptoms: [
            'Bright yellow-orange or reddish spots on the upper leaf surface',
            'Raised orange pustules with tube-like finger projections on the underside of leaves',
            'Premature leaf dropping and distorted fruit blemishes'
        ],
        organicTreatments: [
            'Apply sulfur or copper soap solutions at pink bud through 3 weeks past petal fall.',
            'Introduce biofungicide Bacillus subtilis upon first sign of orange spotting.'
        ],
        chemicalTreatments: [
            'Apply Myclobutanil or Propiconazole at 7-10 day intervals from blossom cluster stage.'
        ],
        prevention: [
            'Eradicate or prune cedar rust galls from nearby juniper/red cedar trees within 500 meters.',
            'Plant rust-immune varieties such as Prima, Priscilla, or Redfree.'
        ]
    },
    'Apple___healthy': {
        crop: 'Apple',
        disease: 'Healthy Apple Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Leaf specimen displays vibrant chlorophyll pigmentation, robust venation, and intact cuticle barrier with zero detectable pathogens.',
        symptoms: [
            'Deep green, uniform leaf coloration without chlorosis or necrosis',
            'Smooth margins with crisp serration and intact cellular leaf structure',
            'No fungal mycelium, bacterial exudates, or pest chewing marks'
        ],
        organicTreatments: [
            'Continue standard organic maintenance; no corrective treatment required.',
            'Apply seaweed kelp extract spray monthly to fortify systemic acquired resistance.'
        ],
        chemicalTreatments: [
            'No chemical fungicides needed. Maintain preventative integrated pest monitoring.'
        ],
        prevention: [
            'Ensure consistent deep drip irrigation (1-2 inches weekly during fruit set).',
            'Maintain 3-inch organic woodchip mulch ring leaving 6 inches clear around trunk.'
        ]
    },
    'Blueberry___healthy': {
        crop: 'Blueberry',
        disease: 'Healthy Blueberry Bush',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Optimal blueberry tissue health with lustrous waxy cuticle, excellent vigor, and balanced soil acidity absorption.',
        symptoms: [
            'Glossy dark green elliptic leaves free of rust or spotting',
            'Strong terminal shoots and firm stems with proper vegetative node spacing'
        ],
        organicTreatments: ['Maintain organic pine bark mulch to preserve low soil pH (4.5 - 5.2).'],
        chemicalTreatments: ['None required.'],
        prevention: ['Test soil acidity semi-annually; top-dress with elemental sulfur if pH exceeds 5.5.']
    },
    'Cherry_(including_sour)___Powdery_mildew': {
        crop: 'Cherry',
        disease: 'Powdery Mildew',
        pathogen: 'Podosphaera clandestina (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Superficial white powdery fungal mycelium covering young leaves and shoots, curling foliage and causing fruit skin scarring.',
        symptoms: [
            'White talcum-powder-like patches on leaves and tender terminal shoots',
            'Leaf curling, upward cupping, hardening, and stunted new growth',
            'Circular dull markings on ripening cherries'
        ],
        organicTreatments: [
            'Apply Potassium Bicarbonate (MilStop) or horticultural oil spray (1-2%).',
            'Spray diluted organic whole milk solution (1:9 ratio with water) on sunny mornings.'
        ],
        chemicalTreatments: [
            'Apply Quinoxyfen, Trifloxystrobin, or Fenbuconazole before bloom and at shuck fall.'
        ],
        prevention: [
            'Avoid high-nitrogen fertilizer which pushes susceptible lush soft foliage.',
            'Improve air circulation through dormant interior spur pruning.'
        ]
    },
    'Cherry_(including_sour)___healthy': {
        crop: 'Cherry',
        disease: 'Healthy Cherry Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Pristine cherry foliage showing strong chlorophyll density, balanced transpiration, and intact leaf structure.',
        symptoms: ['Lush dark green serrated leaves with smooth texture and strong stem attachments.'],
        organicTreatments: ['Apply compost tea drench around dripline for optimal root microbiome.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Protect trunk against sunscald with white latex wrap during cold winters.']
    },
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot': {
        crop: 'Corn (Maize)',
        disease: 'Gray Leaf Spot',
        pathogen: 'Cercospora zeae-maydis (Fungus)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'A devastating fungal disease causing rectangular tan to gray lesions bound by leaf veins, causing extensive canopy dieback and yield loss.',
        symptoms: [
            'Distinct rectangular, vein-delimited lesions turning grayish-brown',
            'Lesions coalescing into large necrotic blights across leaf blade',
            'Premature senescence and stalk lodging in humid, warm conditions'
        ],
        organicTreatments: [
            'Apply bio-fungicides based on Trichoderma harzianum to soil and lower canopy.'
        ],
        chemicalTreatments: [
            'Apply Pyraclostrobin + Fluxapyroxad (Priaxor) or Azoxystrobin at VT-R1 silk growth stage.'
        ],
        prevention: [
            'Implement minimum 2-year crop rotation with non-host crops like soybeans or wheat.',
            'Use chisel plowing to incorporate and decompose crop residue before replanting.'
        ]
    },
    'Corn_(maize)___Common_rust_': {
        crop: 'Corn (Maize)',
        disease: 'Common Rust',
        pathogen: 'Puccinia sorghi (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Airborne fungal spores produce cinnamon-brown pustules across both upper and lower leaf surfaces, reducing solar energy capture.',
        symptoms: [
            'Oval to elongate cinnamon-brown pustules (uredinia) scattered across leaves',
            'Pustules rupturing leaf epidermis to release powdery reddish-brown spores',
            'Chlorotic halo surrounding ruptured pustules during humid weather'
        ],
        organicTreatments: ['Apply copper fungicides if infection begins very early on sweet corn varieties.'],
        chemicalTreatments: ['Fungicide sprays with Pyraclostrobin, Tebuconazole, or Azoxystrobin if pustules reach 5% canopy before silking.'],
        prevention: ['Select rust-resistant hybrid seed varieties (Rp gene resistant hybrids).']
    },
    'Corn_(maize)___Northern_Leaf_Blight': {
        crop: 'Corn (Maize)',
        disease: 'Northern Leaf Blight',
        pathogen: 'Exserohilum turcicum (Fungus)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'Characterized by long, cigar-shaped grayish-green lesions that turn tan, causing widespread photosynthetic failure.',
        symptoms: [
            'Long elliptical or cigar-shaped lesions (1-6 inches long) with rounded edges',
            'Lesions turn grayish-green to tan with dark fungal spore zones in humid air',
            'Widespread foliage death starting on lower leaves and progressing upwards'
        ],
        organicTreatments: ['Apply compost tea and certified organic copper sulfate early in vegetative stages.'],
        chemicalTreatments: ['Apply Propiconazole or Azoxystrobin at threshold when lesion reaches third leaf below ear.'],
        prevention: ['Deep tillage of infected stubble and 1-2 year rotational rotation away from maize.']
    },
    'Corn_(maize)___healthy': {
        crop: 'Corn (Maize)',
        disease: 'Healthy Corn Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Vigorous corn canopy with robust parallel venation, rich nitrogen uptake, and zero sign of fungal or bacterial lesions.',
        symptoms: ['Broad, emerald-green linear leaves with firm midribs and clean leaf collars.'],
        organicTreatments: ['Side-dress with organic blood meal or fish emulsion for optimal vegetative nitrogen.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Maintain proper plant density (30,000-34,000 plants/acre) for optimal sunlight interception.']
    },
    'Grape___Black_rot': {
        crop: 'Grape',
        disease: 'Black Rot',
        pathogen: 'Guignardia bidwellii (Fungus)',
        severity: 'Critical',
        isHealthy: false,
        summary: 'One of the most destructive grape diseases worldwide, turning berries into hard, shriveled black mummies and causing red-brown foliar spots.',
        symptoms: [
            'Small circular reddish-brown leaf spots with dark margins and tiny black specks',
            'Young berries rot rapidly, soften, and shrivel into jet-black wrinkled mummies'
        ],
        organicTreatments: ['Apply copper-lime Bordeaux mixture or sulfur from bud swell to fruit set.'],
        chemicalTreatments: ['Apply Mancozeb, Captan, or Tebuconazole starting at 1-inch shoot growth.'],
        prevention: ['Drop and remove all mummified grape clusters from vines and ground during winter pruning.']
    },
    'Grape___Esca_(Black_Measles)': {
        crop: 'Grape',
        disease: 'Esca (Black Measles)',
        pathogen: 'Phaeomoniella chlamydospora & Fomitiporia mediterranea',
        severity: 'Severe',
        isHealthy: false,
        summary: 'A complex trunk and wood disease producing characteristic "tiger stripe" leaves and purple-spotted speckled fruit.',
        symptoms: [
            'Interveinal chlorosis and necrosis creating a distinctive "tiger-stripe" pattern',
            'Dark purple-brown spots ("measles") on berries with cracked skins',
            'Sudden vine collapse (apoplexy) during hot summer spells'
        ],
        organicTreatments: ['Paint vine pruning wounds with sealants containing Trichoderma harzianum.'],
        chemicalTreatments: ['Pruning wound protection with thiophanate-methyl paste.'],
        prevention: ['Prune vines late in winter dormancy when wound healing is fastest.']
    },
    'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)': {
        crop: 'Grape',
        disease: 'Leaf Blight (Pseudocercospora)',
        pathogen: 'Pseudocercospora vitis (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Causes irregular dark brown necrotic patches on leaves, inducing premature autumn drop and lower berry sugar levels.',
        symptoms: [
            'Irregular reddish-brown lesions with distinct dark borders on upper leaf surface',
            'Olive-brown felt-like fungal growth on lesion undersides in damp conditions'
        ],
        organicTreatments: ['Apply wettable sulfur or copper hydroxide post-harvest.'],
        chemicalTreatments: ['Apply Strobilurin fungicides (Kresoxim-methyl) as preventive sprays.'],
        prevention: ['Manage vineyard canopy through vertical shoot positioning (VSP) for maximum air movement.']
    },
    'Grape___healthy': {
        crop: 'Grape',
        disease: 'Healthy Grapevine Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Prime grapevine leaf displaying lush palmate shape, strong vascular integrity, and excellent photosynthetic capacity.',
        symptoms: ['Vibrant green palmate leaves with sharp lobing, supple texture, and clear margins.'],
        organicTreatments: ['Apply mycorrhizal root inoculation to support water uptake.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Maintain balanced cluster thinning to match leaf area index.']
    },
    'Orange___Haunglongbing_(Citrus_greening)': {
        crop: 'Orange / Citrus',
        disease: 'Citrus Greening (Huanglongbing - HLB)',
        pathogen: 'Candidatus Liberibacter asiaticus (Bacteria via Psyllid vector)',
        severity: 'Critical',
        isHealthy: false,
        summary: 'A fatal bacterial vascular infection spread by Asian citrus psyllids, causing blotchy yellow mottle leaves, bitter misshapen fruit, and tree death.',
        symptoms: [
            'Asymmetrical, blotchy mottled yellowing across leaf blades crossing leaf veins',
            'Yellow vein corking, thickening, and small, upright leaves (rabbit ears)',
            'Lopsided small green fruit with bitter taste and aborted dark seeds'
        ],
        organicTreatments: [
            'Aggressive biological control using predatory wasps (Tamarixia radiata) against psyllids.',
            'Nutritional therapeutic foliar sprays with zinc, manganese, and potassium phosphite.'
        ],
        chemicalTreatments: [
            'Targeted systemic insecticides (Imidacloprid, Thiamethoxam) to manage vector psyllid populations.',
            'Oxytetracycline micro-injections into infected tree trunks by licensed agricultural specialists.'
        ],
        prevention: [
            'Quarantine planting materials; purchase certified disease-free rootstock only.',
            'Immediately rogue out and destroy confirmed infected trees to protect neighboring citrus groves.'
        ]
    },
    'Peach___Bacterial_spot': {
        crop: 'Peach',
        disease: 'Bacterial Spot',
        pathogen: 'Xanthomonas arboricola pv. pruni (Bacteria)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'Causes small angular water-soaked lesions that drop out creating a "shot-hole" appearance, alongside deep fruit cracking.',
        symptoms: [
            'Angular water-soaked spots turning purple-black near leaf tips and midribs',
            'Infected leaf tissue drops out, leaving ragged "shot-hole" perforations',
            'Pitted, sunken, gum-oozing black craters on peach fruit skin'
        ],
        organicTreatments: ['Apply fixed copper formulations at 0.5 to 1 lb/acre starting at bud swell.'],
        chemicalTreatments: ['Apply Oxytetracycline (Mycoshield) sprays at weekly intervals from petal fall to shuck split.'],
        prevention: ['Erect windbreaks to diminish sand-blasting abrasion that facilitates bacterial entry.']
    },
    'Peach___healthy': {
        crop: 'Peach',
        disease: 'Healthy Peach Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Glossy lanceolate peach foliage with rich chlorophyll content, intact stomatal function, and robust branch nodes.',
        symptoms: ['Supple, elongated lanceolate leaves with smooth finely serrated margins.'],
        organicTreatments: ['Foliar micronutrient spray (chelated iron & zinc) in spring.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Ensure free-draining sandy loam soil; avoid waterlogged roots.']
    },
    'Pepper,_bell___Bacterial_spot': {
        crop: 'Bell Pepper',
        disease: 'Bacterial Spot',
        pathogen: 'Xanthomonas campestris pv. vesicatoria (Bacteria)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'Spreads rapidly in warm, rainy weather creating dark water-soaked spots on foliage and blister-like pustules on pepper pods.',
        symptoms: [
            'Small, circular to irregular water-soaked spots on leaf undersides',
            'Lesions turn dark brown with dead necrotic centers causing extensive defoliation',
            'Raised rough blister spots on green bell peppers'
        ],
        organicTreatments: ['Apply fixed copper spray blended with Regalia bio-fungicide (Reynoutria extract).'],
        chemicalTreatments: ['Spray Copper hydroxide mixed with Mancozeb to bypass copper-resistant bacterial strains.'],
        prevention: ['Use hot water seed treatment (50°C for 25 minutes) before planting.', 'Use drip irrigation exclusively to keep foliage dry.']
    },
    'Pepper,_bell___healthy': {
        crop: 'Bell Pepper',
        disease: 'Healthy Bell Pepper Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Firm, glossy foliage with optimal turgor pressure, clean venation, and strong flowering terminal buds.',
        symptoms: ['Lustrous deep green leaves with crisp edges and healthy branching nodes.'],
        organicTreatments: ['Apply bone meal and Epsom salt (magnesium sulfate) for robust cell walls.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Maintain even soil moisture to prevent blossom end rot in upcoming peppers.']
    },
    'Potato___Early_blight': {
        crop: 'Potato',
        disease: 'Early Blight',
        pathogen: 'Alternaria solani (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Produces distinctive target-like concentric rings on older potato leaves, reducing tuber size and causing dry rot.',
        symptoms: [
            'Dark brown to black spots with concentric rings resembling miniature archery targets',
            'Yellow chlorotic halos surrounding lesions on lower mature foliage',
            'Leaves eventually wither, cup, and cling dry to the potato stem'
        ],
        organicTreatments: ['Spray Copper octanoate or Serenade (Bacillus subtilis) at 7-day intervals.'],
        chemicalTreatments: ['Apply Chlorothalonil (Bravo), Mancozeb, or Azoxystrobin starting at row closure.'],
        prevention: ['Rotate potato fields on a 3-year cycle with non-solanaceous crops.', 'Avoid overhead sprinkler watering late in the day.']
    },
    'Potato___Late_blight': {
        crop: 'Potato',
        disease: 'Late Blight (Irish Famine Pathogen)',
        pathogen: 'Phytophthora infestans (Oomycete)',
        severity: 'Critical',
        isHealthy: false,
        summary: 'An extraordinarily fast-moving water mold capable of rotting entire fields within days in cool, wet weather.',
        symptoms: [
            'Large, dark brown to purplish-black water-soaked blotches with pale green borders',
            'Delicate white fungal-like sporulation on leaf undersides during high humidity',
            'Stems turn black and slimy; tubers develop copper-brown granular rot beneath skin'
        ],
        organicTreatments: ['Spray preventative copper hydroxide before rainy periods; destroy heavily infected plants.'],
        chemicalTreatments: ['Apply systemic fungicides like Mandipropamid (Revus), Cymoxanil (Curzate), or Fluopicolide.'],
        prevention: ['Plant certified disease-free seed tubers only; eliminate cull piles immediately.']
    },
    'Potato___healthy': {
        crop: 'Potato',
        disease: 'Healthy Potato Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Vigorous compound leaves exhibiting rich green coloring, clean petioles, and robust photosynthetic conversion for tuber bulking.',
        symptoms: ['Compound leaves with lush emerald leaflets and sturdy pubescent stems.'],
        organicTreatments: ['Apply potassium sulfate top dressing to promote solid tuber development.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Hill up soil around stems to prevent tubers from sun exposure and greening.']
    },
    'Raspberry___healthy': {
        crop: 'Raspberry',
        disease: 'Healthy Raspberry Bush',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Pristine cane foliage with intact serrated leaf margins and strong primocane vegetative vigor.',
        symptoms: ['Compound pinnate leaves with silvery undersides and clean prickles.'],
        organicTreatments: ['Apply well-rotted leaf mold compost over cane root zone.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Prune floricanes to the ground immediately after harvest.']
    },
    'Soybean___healthy': {
        crop: 'Soybean',
        disease: 'Healthy Soybean Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Trifoliate leaves exhibiting optimal rhizobial nitrogen fixation, uniform color, and sturdy canopy closure.',
        symptoms: ['Crisp trifoliate leaves with clean vein networks and intact stomata.'],
        organicTreatments: ['Inoculate seed with Bradyrhizobium japonicum before sowing.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Practice crop rotation with corn to break weed and pathogen cycles.']
    },
    'Squash___Powdery_mildew': {
        crop: 'Squash',
        disease: 'Powdery Mildew',
        pathogen: 'Podosphaera xanthii (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Covers broad squash leaves with white flour-like fungal powder, causing premature sun-scald of fruits and reduced sugars.',
        symptoms: [
            'White talcum powder spots spreading over upper and lower leaf surfaces',
            'Infected leaves turn yellow, brown, curl upward, and become brittle',
            'Stems and petioles become dusted with powdery fungal growth'
        ],
        organicTreatments: [
            'Apply Potassium Bicarbonate mixed with horticultural oil at first sign of spots.',
            'Spray pure neem oil (cold pressed) every 7 days during dry, humid periods.'
        ],
        chemicalTreatments: ['Apply Triflumizole (Procure) or Myclobutanil early in disease progression.'],
        prevention: ['Plant resistant cultivars; provide wide plant spacing (4-6 feet) for air drainage.']
    },
    'Strawberry___Leaf_scorch': {
        crop: 'Strawberry',
        disease: 'Leaf Scorch',
        pathogen: 'Diplocarpon earlianum (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Causes numerous purple to dark brown irregular spots that merge, giving the strawberry bed a scorched, burned appearance.',
        symptoms: [
            'Irregular purple to reddish-brown blotches without white centers',
            'Spots coalesce until entire leaf margins curl brown and appear torched',
            'Fruit stems develop dark lesions causing small, unmarketable berries'
        ],
        organicTreatments: ['Apply copper fungicides after spring renovation and after leaf emergence.'],
        chemicalTreatments: ['Apply Pyraclostrobin (Cabrio) or Captan during flower bud emergence.'],
        prevention: ['Renovate strawberry beds annually by mowing old leaves and burning debris.', 'Use straw mulch to prevent soil splashing onto foliage.']
    },
    'Strawberry___healthy': {
        crop: 'Strawberry',
        disease: 'Healthy Strawberry Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Vibrant trifoliate strawberry leaflets with glossy cuticle, excellent crown emergence, and healthy stolon runners.',
        symptoms: ['Lustrous trifoliate leaves with scalloped margins and robust pink/green crowns.'],
        organicTreatments: ['Apply pine needle mulch to maintain soil acidity and discourage slugs.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Ensure well-drained raised beds to protect crown from standing water.']
    },
    'Tomato___Bacterial_spot': {
        crop: 'Tomato',
        disease: 'Bacterial Spot',
        pathogen: 'Xanthomonas spp. (Bacteria)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'Forms small dark water-soaked spots with yellow halos; severe defoliation exposes developing tomatoes to sunscald.',
        symptoms: [
            'Small (under 3mm) dark greasy water-soaked spots that turn black with halos',
            'Centers of spots may tear out; severe leaf yellowing and drop',
            'Small raised scab-like rough dark blisters on tomato fruit'
        ],
        organicTreatments: ['Apply fixed copper sulfate tank-mixed with Bacillus amyloliquefaciens.'],
        chemicalTreatments: ['Spray copper hydroxide combined with Mancozeb weekly during humid conditions.'],
        prevention: ['Avoid overhead irrigation entirely; clean staking stakes and cages with bleach solution.']
    },
    'Tomato___Early_blight': {
        crop: 'Tomato',
        disease: 'Early Blight',
        pathogen: 'Alternaria solani (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Characteristic target-board concentric dark rings on lowest leaves, gradually advancing up the plant during warm, damp weather.',
        symptoms: [
            'Dark brown spots with concentric concentric bullseye rings on older leaves',
            'Surrounding leaf tissue turns chlorotic yellow; progressive bottom-up defoliation',
            'Sunken dark lesions on stem bases and near fruit stem attachment'
        ],
        organicTreatments: [
            'Prune off all lower branches up to 18 inches off the soil line to eliminate splashback.',
            'Apply Copper octanoate or Bio-fungicide Serenade weekly at first signs.'
        ],
        chemicalTreatments: ['Apply Chlorothalonil (Daconil) or Mancozeb preventative sprays every 7-10 days.'],
        prevention: ['Lay thick woven landscape fabric or straw mulch around tomato roots.', 'Stake and prune suckers to optimize wind ventilation.']
    },
    'Tomato___Late_blight': {
        crop: 'Tomato',
        disease: 'Late Blight',
        pathogen: 'Phytophthora infestans (Oomycete)',
        severity: 'Critical',
        isHealthy: false,
        summary: 'Rapidly destroys foliage and fruit in wet weather; leaves turn water-soaked brown and white fungal mold appears on undersides.',
        symptoms: [
            'Large pale green to oily brown water-soaked blotches on leaves and stems',
            'Frosty white fungal-like downy growth on undersides during morning dew',
            'Firm, greasy olive-brown rot patches across green tomato shoulders'
        ],
        organicTreatments: ['Copper fungicides before rain events; immediate bag-and-destroy of infected plants.'],
        chemicalTreatments: ['Apply systemic fungicides: Cyazofamid (Ranman), Dimethomorph, or Mandipropamid.'],
        prevention: ['Avoid planting near potatoes; choose blight-tolerant varieties like Mountain Magic, Defiant.']
    },
    'Tomato___Leaf_Mold': {
        crop: 'Tomato',
        disease: 'Leaf Mold',
        pathogen: 'Passalora fulva (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Thrives in humid greenhouses and polytunnels, producing pale yellow spots on upper leaves and velvety olive mold below.',
        symptoms: [
            'Pale yellow chlorotic patches with indistinct borders on upper leaf surfaces',
            'Dense, velvety olive-green to brown mold spore carpet on undersides',
            'Infected leaves wither and drop, reducing greenhouse fruit sizing'
        ],
        organicTreatments: ['Spray biofungicide Trichoderma or potassium bicarbonate.'],
        chemicalTreatments: ['Apply Chlorothalonil or Azoxystrobin if humidity exceeds 85%.'],
        prevention: ['Maintain greenhouse relative humidity below 80% with ventilation fans.']
    },
    'Tomato___Septoria_leaf_spot': {
        crop: 'Tomato',
        disease: 'Septoria Leaf Spot',
        pathogen: 'Septoria lycopersici (Fungus)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'Produces abundant circular gray-centered spots with dark margins and tiny black pycnidia specks, causing rapid lower defoliation.',
        symptoms: [
            'Numerous circular spots (1-3mm) with gray or tan centers and dark brown borders',
            'Tiny black pepper-like fruiting bodies (pycnidia) inside lesion centers',
            'Lower leaves turn completely yellow and wither rapidly'
        ],
        organicTreatments: ['Remove infected bottom leaves immediately; apply liquid copper spray.'],
        chemicalTreatments: ['Apply Chlorothalonil, Mancozeb, or Pyraclostrobin on a 7-day schedule.'],
        prevention: ['Mulch thoroughly; never work in tomato patch while plants are wet with morning dew.']
    },
    'Tomato___Spider_mites Two-spotted_spider_mite': {
        crop: 'Tomato',
        disease: 'Two-Spotted Spider Mite Infestation',
        pathogen: 'Tetranychus urticae (Arachnid Pest)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'Microscopic sap-sucking arachnids that puncture plant cells, stippling leaves yellow/bronze and weaving fine silken webs.',
        symptoms: [
            'Fine yellow or white pin-prick stippling across upper leaf surfaces',
            'Delicate silken webbing visible beneath leaves and along leaf petioles',
            'Leaves turn bronze, dry out like parchment, and drop in hot dry weather'
        ],
        organicTreatments: [
            'Release predatory mites (Phytoseiulus persimilis or Neoseiulus californicus).',
            'Spray insecticidal soap or 1% horticultural oil thoroughly on leaf undersides.'
        ],
        chemicalTreatments: ['Apply specific miticides like Bifenazate (Acramite) or Abamectin.'],
        prevention: ['Keep plants well-hydrated; spider mites thrive in dusty, drought-stressed foliage.']
    },
    'Tomato___Target_Spot': {
        crop: 'Tomato',
        disease: 'Target Spot',
        pathogen: 'Corynespora cassiicola (Fungus)',
        severity: 'Moderate',
        isHealthy: false,
        summary: 'Produces circular lesions with light brown centers and faint concentric zones on leaves and sunken pits on fruit.',
        symptoms: [
            'Small brown circular spots expanding with concentric target pattern and yellow halos',
            'Lesions coalesce into ragged brown blights across foliage',
            'Sunken brown spots on fruit with dark central fissures'
        ],
        organicTreatments: ['Apply copper fungicides combined with bio-stimulants at first signs.'],
        chemicalTreatments: ['Apply Boscalid, Pyraclostrobin, or Famoxadone + Cymoxanil.'],
        prevention: ['Ensure adequate row spacing; avoid planting continuous tomato crops on the same soil.']
    },
    'Tomato___Tomato_Yellow_Leaf_Curl_Virus': {
        crop: 'Tomato',
        disease: 'Tomato Yellow Leaf Curl Virus (TYLCV)',
        pathogen: 'Begomovirus (Transmitted by Bemisia whiteflies)',
        severity: 'Critical',
        isHealthy: false,
        summary: 'A viral disease spread by whiteflies causing severe stunting, erect bushy growth, upward leaf curling, and total fruit drop.',
        symptoms: [
            'Upward curling and cupping of leaflets with bright interveinal chlorosis',
            'Severe plant stunting and compact, bushy "bonsai-like" upright appearance',
            'Flowers drop prematurely, resulting in almost complete yield failure'
        ],
        organicTreatments: [
            'Install yellow sticky traps to capture vector whiteflies.',
            'Spray insecticidal soap or pure cold-pressed neem oil to control whitefly nymphs.'
        ],
        chemicalTreatments: [
            'Control whitefly vectors using systemic insecticides (Thiamethoxam, Dinotefuran, Acetamiprid).'
        ],
        prevention: [
            'Use 50-mesh fine insect exclusion netting in nursery beds and tunnels.',
            'Plant virus-resistant hybrid tomato seed (e.g. Tygress, Invictus, Foronti).'
        ]
    },
    'Tomato___Tomato_mosaic_virus': {
        crop: 'Tomato',
        disease: 'Tomato Mosaic Virus (ToMV)',
        pathogen: 'Tobamovirus (Mechanically transmitted)',
        severity: 'Severe',
        isHealthy: false,
        summary: 'A mechanically transmitted virus producing mottled light-and-dark green mosaic leaves, blistering, and stringy "shoestring" foliage.',
        symptoms: [
            'Mottled light and dark green mosaic patterns across leaves',
            'Distorted, blistered leaflets with fern-like or "shoestring" malformations',
            'Internal brown necrosis in ripening tomatoes (browning of fruit wall)'
        ],
        organicTreatments: [
            'No cure exists once infected; rogue out and bag infected plants immediately.',
            'Wash tools and hands in non-fat dry milk solution (20%) which deactivates virus particles.'
        ],
        chemicalTreatments: ['No chemical viricide exists; focus entirely on sanitation and vector exclusion.'],
        prevention: [
            'Do not use tobacco products near tomato plants (tobamoviruses persist in tobacco).',
            'Plant resistant tomato cultivars labeled with the "ToMV" or "TMV" gene code.'
        ]
    },
    'Tomato___healthy': {
        crop: 'Tomato',
        disease: 'Healthy Tomato Foliage',
        pathogen: 'None (Healthy Plant)',
        severity: 'None',
        isHealthy: true,
        summary: 'Pristine solanaceous foliage with lush deep green pigmentation, healthy glandular trichome hairs, and vigorous growth shoots.',
        symptoms: ['Rich emerald serrated leaflets, strong glandular odor, and healthy flower trusses.'],
        organicTreatments: ['Apply balanced tomato fertilizer (5-10-10) with supplemental calcium.'],
        chemicalTreatments: ['None required.'],
        prevention: ['Maintain steady drip watering schedule to avoid calcium deficiency blossom end rot.']
    }
};

// Preset Botanical Sample Leaves for Instant 1-Click Testing (Embedded High-Res SVG Artwork)
const SAMPLE_LEAF_PRESETS = [
    {
        id: 'sample-tomato-early-blight',
        title: 'Tomato Leaf - Early Blight',
        crop: 'Tomato',
        predictedClass: 'Tomato___Early_blight',
        confidence: 97.4,
        description: 'Shows classic concentric target rings with chlorotic yellow margins on lower leaflets.',
        badgeColor: 'amber',
        svg: `<svg viewBox="0 0 300 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="leafGrad1" cx="45%" cy="40%" r="65%">
                    <stop offset="0%" stop-color="#4ade80" />
                    <stop offset="70%" stop-color="#15803d" />
                    <stop offset="100%" stop-color="#14532d" />
                </radialGradient>
                <radialGradient id="blightSpot1" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#291807" />
                    <stop offset="35%" stop-color="#451a03" />
                    <stop offset="65%" stop-color="#78350f" />
                    <stop offset="85%" stop-color="#ca8a04" />
                    <stop offset="100%" stop-color="#eab308" stop-opacity="0" />
                </radialGradient>
            </defs>
            <rect width="300" height="300" fill="#0f172a" rx="16" opacity="0.3"/>
            <!-- Stem -->
            <path d="M 150 280 Q 148 200 145 30" stroke="#14532d" stroke-width="7" fill="none" stroke-linecap="round"/>
            <!-- Leaf Body -->
            <path d="M 145 30 C 90 60, 40 130, 70 210 C 90 260, 140 270, 150 280 C 160 270, 210 260, 230 210 C 260 130, 210 60, 145 30 Z" fill="url(#leafGrad1)"/>
            <!-- Veins -->
            <path d="M 145 50 Q 110 80 85 110" stroke="#86efac" stroke-width="2.5" fill="none" opacity="0.6"/>
            <path d="M 146 80 Q 185 100 215 130" stroke="#86efac" stroke-width="2.5" fill="none" opacity="0.6"/>
            <path d="M 147 130 Q 95 160 80 185" stroke="#86efac" stroke-width="2" fill="none" opacity="0.6"/>
            <path d="M 148 160 Q 190 190 220 215" stroke="#86efac" stroke-width="2" fill="none" opacity="0.6"/>
            <!-- Early Blight Concentric Spots -->
            <circle cx="115" cy="140" r="32" fill="url(#blightSpot1)"/>
            <circle cx="115" cy="140" r="22" stroke="#451a03" stroke-width="2" fill="none" opacity="0.8"/>
            <circle cx="115" cy="140" r="14" stroke="#78350f" stroke-width="2" fill="none" opacity="0.9"/>
            <circle cx="115" cy="140" r="6" fill="#1c0f04"/>
            <!-- Smaller Blight Spot -->
            <circle cx="185" cy="190" r="24" fill="url(#blightSpot1)"/>
            <circle cx="185" cy="190" r="15" stroke="#451a03" stroke-width="1.5" fill="none"/>
            <circle cx="185" cy="190" r="7" stroke="#78350f" stroke-width="1.5" fill="none"/>
        </svg>`
    },
    {
        id: 'sample-apple-scab',
        title: 'Apple Leaf - Apple Scab',
        crop: 'Apple',
        predictedClass: 'Apple___Apple_scab',
        confidence: 96.8,
        description: 'Displays dark olive-black feathery lesions and slight crinkling on the leaf blade.',
        badgeColor: 'amber',
        svg: `<svg viewBox="0 0 300 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="appleLeaf" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stop-color="#22c55e" />
                    <stop offset="60%" stop-color="#16a34a" />
                    <stop offset="100%" stop-color="#065f46" />
                </radialGradient>
            </defs>
            <rect width="300" height="300" fill="#0f172a" rx="16" opacity="0.3"/>
            <!-- Stem -->
            <path d="M 150 285 Q 150 220 148 40" stroke="#064e3b" stroke-width="6" fill="none"/>
            <!-- Leaf Outline -->
            <path d="M 148 40 C 90 70, 50 140, 70 210 C 85 250, 130 275, 150 285 C 170 275, 215 250, 230 210 C 250 140, 210 70, 148 40 Z" fill="url(#appleLeaf)"/>
            <!-- Serrated edges illusion & Veins -->
            <path d="M 148 70 Q 110 100 85 130" stroke="#bbf7d0" stroke-width="2" fill="none" opacity="0.5"/>
            <path d="M 148 110 Q 190 140 215 170" stroke="#bbf7d0" stroke-width="2" fill="none" opacity="0.5"/>
            <path d="M 149 160 Q 100 185 80 215" stroke="#bbf7d0" stroke-width="2" fill="none" opacity="0.5"/>
            <!-- Scab Olive-Black Lesions -->
            <path d="M 105 110 Q 125 105 130 125 Q 120 145 100 140 Q 88 125 105 110 Z" fill="#1c281e" opacity="0.95"/>
            <path d="M 165 145 Q 185 135 195 155 Q 185 180 160 170 Q 150 155 165 145 Z" fill="#19231b" opacity="0.95"/>
            <circle cx="130" cy="180" r="14" fill="#1c281e" opacity="0.85"/>
            <circle cx="170" cy="95" r="9" fill="#1c281e" opacity="0.8"/>
        </svg>`
    },
    {
        id: 'sample-potato-healthy',
        title: 'Potato Leaf - 100% Healthy',
        crop: 'Potato',
        predictedClass: 'Potato___healthy',
        confidence: 99.1,
        description: 'Vibrant pristine leaflet with full emerald chlorophyll coverage and no blemishes.',
        badgeColor: 'emerald',
        svg: `<svg viewBox="0 0 300 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="healthyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#4ade80" />
                    <stop offset="50%" stop-color="#16a34a" />
                    <stop offset="100%" stop-color="#0f766e" />
                </linearGradient>
            </defs>
            <rect width="300" height="300" fill="#0f172a" rx="16" opacity="0.3"/>
            <!-- Stem -->
            <path d="M 150 285 Q 150 180 150 35" stroke="#15803d" stroke-width="6" fill="none" stroke-linecap="round"/>
            <!-- Main Oval Leaf -->
            <path d="M 150 35 C 75 70, 55 160, 80 230 C 105 270, 140 280, 150 285 C 160 280, 195 270, 220 230 C 245 160, 225 70, 150 35 Z" fill="url(#healthyGrad)"/>
            <!-- Elegant Leaf Veining -->
            <path d="M 150 65 Q 110 95 85 125" stroke="#bbf7d0" stroke-width="2.5" fill="none" opacity="0.7"/>
            <path d="M 150 65 Q 190 95 215 125" stroke="#bbf7d0" stroke-width="2.5" fill="none" opacity="0.7"/>
            <path d="M 150 115 Q 100 145 75 175" stroke="#bbf7d0" stroke-width="2" fill="none" opacity="0.7"/>
            <path d="M 150 115 Q 200 145 225 175" stroke="#bbf7d0" stroke-width="2" fill="none" opacity="0.7"/>
            <path d="M 150 170 Q 110 200 90 225" stroke="#bbf7d0" stroke-width="1.8" fill="none" opacity="0.7"/>
            <path d="M 150 170 Q 190 200 210 225" stroke="#bbf7d0" stroke-width="1.8" fill="none" opacity="0.7"/>
            <!-- Glossy Highlight -->
            <path d="M 140 60 C 105 100, 95 160, 110 210" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.3" stroke-linecap="round"/>
        </svg>`
    },
    {
        id: 'sample-grape-black-rot',
        title: 'Grape Leaf - Black Rot',
        crop: 'Grape',
        predictedClass: 'Grape___Black_rot',
        confidence: 98.2,
        description: 'Palmate foliage with red-brown necrotic lesions bounded by dark rings.',
        badgeColor: 'rose',
        svg: `<svg viewBox="0 0 300 300" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="grapeGrad" cx="50%" cy="40%" r="60%">
                    <stop offset="0%" stop-color="#34d399" />
                    <stop offset="70%" stop-color="#059669" />
                    <stop offset="100%" stop-color="#064e3b" />
                </radialGradient>
            </defs>
            <rect width="300" height="300" fill="#0f172a" rx="16" opacity="0.3"/>
            <!-- Stem -->
            <path d="M 150 285 Q 155 230 150 90" stroke="#047857" stroke-width="7" fill="none"/>
            <!-- 5-Lobed Palmate Leaf -->
            <path d="M 150 40 C 120 70 80 80 60 110 C 45 130 50 170 80 185 C 65 210 80 240 110 250 C 130 260 145 280 150 285 C 155 280 170 260 190 250 C 220 240 235 210 220 185 C 250 170 255 130 240 110 C 220 80 180 70 150 40 Z" fill="url(#grapeGrad)"/>
            <!-- Palmate Veins -->
            <path d="M 150 90 L 100 130" stroke="#a7f3d0" stroke-width="2.5" opacity="0.6"/>
            <path d="M 150 90 L 200 130" stroke="#a7f3d0" stroke-width="2.5" opacity="0.6"/>
            <path d="M 150 90 L 80 180" stroke="#a7f3d0" stroke-width="2" opacity="0.6"/>
            <path d="M 150 90 L 220 180" stroke="#a7f3d0" stroke-width="2" opacity="0.6"/>
            <!-- Black Rot Spots -->
            <circle cx="110" cy="140" r="22" fill="#7f1d1d" opacity="0.9"/>
            <circle cx="110" cy="140" r="16" fill="#450a0a"/>
            <circle cx="180" cy="165" r="18" fill="#7f1d1d" opacity="0.85"/>
            <circle cx="180" cy="165" r="12" fill="#450a0a"/>
            <circle cx="140" cy="205" r="14" fill="#7f1d1d" opacity="0.8"/>
        </svg>`
    }
];

// Helper to convert SVG string to a renderable image DataURL via browser
function svgToDataUrl(svgString) {
    const encoded = encodeURIComponent(svgString.trim());
    return `data:image/svg+xml;charset=utf-8,${encoded}`;
}

// Convert SVG to actual File/Blob safely with zero-hang fallback
async function svgToFile(svgString, fileName = 'sample-leaf.png') {
    return new Promise((resolve) => {
        let resolved = false;
        const fallback = () => {
            if (resolved) return;
            resolved = true;
            const blob = new Blob([svgString], { type: 'image/svg+xml' });
            const file = new File([blob], fileName.replace('.png', '.svg'), { type: 'image/svg+xml' });
            resolve(file);
        };

        // Safety timeout - never hang!
        const timer = setTimeout(fallback, 400);

        try {
            const img = new Image();
            img.onload = () => {
                if (resolved) return;
                clearTimeout(timer);
                resolved = true;
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = 300;
                    canvas.height = 300;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0);
                    canvas.toBlob((blob) => {
                        if (blob) {
                            const file = new File([blob], fileName, { type: 'image/png' });
                            resolve(file);
                        } else {
                            fallback();
                        }
                    }, 'image/png');
                } catch (e) {
                    fallback();
                }
            };
            img.onerror = () => {
                clearTimeout(timer);
                fallback();
            };
            img.src = svgToDataUrl(svgString);
        } catch (e) {
            clearTimeout(timer);
            fallback();
        }
    });
}

/**
 * Returns detailed biological reason for cause & transmission triggers
 */
function getDiseaseCause(info) {
    if (!info) return "Etiological cause undetermined.";
    if (info.cause) return info.cause;

    if (info.isHealthy) {
        return "Optimal physiological vigor. Plant exhibits intact waxy cuticle defense, balanced chlorophyll transpiration, robust root uptake, and zero pathogen colonies.";
    }

    const path = (info.pathogen || '').toLowerCase();
    const disease = (info.disease || '').toLowerCase();

    if (path.includes('virus') || disease.includes('virus')) {
        return "Viral inoculation transmitted through sap-feeding insect vectors (whiteflies, thrips, aphids) or via mechanical rubbing against contaminated tools, clothing, or field machinery. The virus replicates inside host cellular RNA, disrupting chloroplast formation.";
    }
    if (path.includes('bacteria') || disease.includes('bacterial')) {
        return "Bacterial penetration occurring through natural hydathodes/stomata or abrasive micro-wounds caused by blowing sand, pruning, or hail. Warm temperatures (75-90°F) combined with prolonged leaf wetness and splashing water accelerate rapid intercellular spread.";
    }
    if (path.includes('mite') || disease.includes('mite')) {
        return "Microscopic arachnid infestation favored by hot, dry, dusty environmental conditions and drought stress. Spider mites puncture epidermal leaf cells to extract chlorophyll sap, causing characteristic stippling and weaving dense protective silken webs.";
    }
    if (path.includes('oomycete') || disease.includes('late blight')) {
        return "Fast-acting water-mold pathogen (Phytophthora) that thrives in cool, overcast, saturated environments (relative humidity > 90% and temperatures 60-70°F). Swimming biflagellate zoospores germinate rapidly in free water films on leaf surfaces within 2 hours.";
    }
    // Default Fungal
    return "Fungal sporulation triggered by persistent leaf moisture, poor canopy ventilation, and temperatures between 65°F and 85°F. Airborne or rain-splashed conidia germinate upon wet foliage, penetrating the epidermal cuticle via specialized fungal appressoria.";
}
