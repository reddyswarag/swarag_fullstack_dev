export default async function callAiModel(ingredients){
    console.log('ai model called and these are the ingredients :', ingredients)
    const aiResult = `# GRILLED BASIL CHICKEN

Prep: 15 min (plus 1 hr marinating) | Cook: 10–12 min | Serves: 4

**INGREDIENTS**
- 3/4 cup balsamic vinegar
- 1/4 cup tightly packed fresh basil leaves, rinsed and patted dry
- 2 tbsp olive oil
- 1 garlic clove, minced
- 1/2 tsp salt
- 4 plum tomatoes, scrubbed and quartered
- 4 boneless, skinless chicken breast halves (4 oz each)

**DIRECTIONS** ## Blend the vinegar, basil, olive oil, garlic, salt, and tomatoes until smooth. ## Place chicken in a shallow dish, pour marinade over it, cover, and refrigerate for about 1 hour (do not reuse marinade after raw meat). ## Heat grill to medium and oil the grates. ## Grill chicken 4–6 minutes per side until internal temperature reaches 165°F.`

    await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve()
        }, 3000)
    })
    return aiResult
}