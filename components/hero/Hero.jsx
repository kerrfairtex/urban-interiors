import { Box, Button, Flex, Grid, Text } from "@chakra-ui/react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { CaretLeft, CaretRight, MapPin, MessengerLogo } from "phosphor-react";
import { useEffect, useRef, useState } from "react";
import { contactLinks, useContent } from "../../utils/content";

import kaElton01 from "../../public/ka-elton/ka-elton-01.jpg";
import kaElton02 from "../../public/ka-elton/ka-elton-02.jpg";
import kaElton03 from "../../public/ka-elton/ka-elton-03.jpg";
import kaElton04 from "../../public/ka-elton/ka-elton-04.jpg";
import kaElton05 from "../../public/ka-elton/ka-elton-05.jpg";
import kaElton06 from "../../public/ka-elton/ka-elton-06.jpg";
import kaElton07 from "../../public/ka-elton/ka-elton-07.jpg";
import kaElton08 from "../../public/ka-elton/ka-elton-08.jpg";
import kaElton09 from "../../public/ka-elton/ka-elton-09.jpg";
import kaElton10 from "../../public/ka-elton/ka-elton-10.jpg";
import kaElton11 from "../../public/ka-elton/ka-elton-11.jpg";
import kaElton12 from "../../public/ka-elton/ka-elton-12.jpg";
import kaElton13 from "../../public/ka-elton/ka-elton-13.jpg";
import kaElton14 from "../../public/ka-elton/ka-elton-14.jpg";
import kaElton15 from "../../public/ka-elton/ka-elton-15.jpg";
import kaElton17 from "../../public/ka-elton/ka-elton-17.jpg";
import kaElton18 from "../../public/ka-elton/ka-elton-18.jpg";
import kaElton19 from "../../public/ka-elton/ka-elton-19.jpg";
import kaElton20 from "../../public/ka-elton/ka-elton-20.jpg";
import kaElton21 from "../../public/ka-elton/ka-elton-21.jpg";
import kaElton22 from "../../public/ka-elton/ka-elton-22.jpg";
import kaElton23 from "../../public/ka-elton/ka-elton-23.jpg";
import kaElton24 from "../../public/ka-elton/ka-elton-24.jpg";
import kaElton25 from "../../public/ka-elton/ka-elton-25.jpg";

// Built-in photos: shown when no gallery photo is switched on for the banner, and used
// for their blur placeholders when the gallery points at the same files.
const BUILT_IN = [
    { src: kaElton01, alt: "Solid wood panelled door standing in the Ka Elton workshop" },
    { src: kaElton02, alt: "Curved wooden bedside cabinet with open shelves" },
    { src: kaElton03, alt: "Wooden bedside cabinets and shelving units awaiting finishing" },
    { src: kaElton04, alt: "Tall wooden wardrobe frame with open shelves" },
    { src: kaElton05, alt: "Craftsman fitting a wooden door with decorative inlay" },
    { src: kaElton06, alt: "Long wooden shoe rack with slatted shelves" },
    { src: kaElton07, alt: "Panelled wooden door with a warm varnish finish" },
    { src: kaElton08, alt: "Craftsman spray-varnishing a wooden door" },
    { src: kaElton09, alt: "Finished slatted wooden bed frame outside the workshop" },
    { src: kaElton10, alt: "Live-edge solid wood slabs ready for tabletops" },
    { src: kaElton11, alt: "Craftsmen planing timber boards in the workshop" },
    { src: kaElton12, alt: "Craftsman shaping a timber board at the planer" },
    { src: kaElton13, alt: "Craftsman cutting timber at the workshop saw" },
    { src: kaElton14, alt: "Stacks of timber in the open-air workshop" },
    { src: kaElton15, alt: "Craftsman finishing a long wooden shoe rack" },
    { src: kaElton17, alt: "Wooden shoe rack and shelving units in the workshop" },
    { src: kaElton18, alt: "Craftsman spray-varnishing a slatted wooden bed frame" },
    { src: kaElton19, alt: "Craftsman preparing a curved wooden bedside cabinet for finishing" },
    { src: kaElton20, alt: "Craftsman spray-finishing a curved wooden bedside cabinet" },
    { src: kaElton21, alt: "Curved wooden bedside cabinet with open shelves beside a matching side table" },
    { src: kaElton22, alt: "Craftsman varnishing a wooden bed with a panelled headboard" },
    { src: kaElton23, alt: "Row of new slatted wooden bed frames in the workshop yard" },
    { src: kaElton24, alt: "Finished wooden bed frames lined up outside the workshop" },
    { src: kaElton25, alt: "Boy sitting on a newly built wooden bed frame in the workshop yard" },
];
// "/ka-elton/ka-elton-01.jpg" (the gallery's URL) -> the built-in import of that file.
const builtInByUrl = Object.fromEntries(BUILT_IN.map(p => {
    const n = (p.src.src.match(/ka-elton-(\d+)/) || [])[1]
    return [`/ka-elton/ka-elton-${n}.jpg`, p]
}))

// Gallery photos ({ url, caption }) from the home page props -> slides.
const toSlides = (photos) => {
    if (!photos?.length) return BUILT_IN
    return photos.map(({ url, caption }) => {
        const local = builtInByUrl[url]
        return local
            ? { src: local.src, alt: caption || local.alt, blur: true }
            : { src: url, alt: caption || 'Furniture made in the Ka Elton workshop', blur: false }
    })
}

const SLIDE_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

// Square prev/next buttons in the caption strip under the photo.
const stepButtonProps = {
    minWidth: 10,
    height: 10,
    padding: 0,
    rounded: "md",
    color: "text.primary",
    background: "transparent",
    borderWidth: "1.5px",
    borderColor: "border.strong",
    _hover: { background: "bg.surface", borderColor: "text.primary" },
    _active: { transform: "translateY(1px)" },
};

const HeroSlideshow = ({ photos }) => {
    const heroPhotos = toSlides(photos);
    const prefersReducedMotion = useReducedMotion();
    const [currentRaw, setCurrent] = useState(0);
    // The photo list can change (admin edits) while the page is open: stay in range.
    const current = currentRaw % heroPhotos.length;
    // Rotation pauses while a mouse hovers or keyboard focus is inside.
    const [isHovered, setIsHovered] = useState(false);
    const [hasFocus, setHasFocus] = useState(false);
    const touchStartX = useRef(null);

    // Autoplay even when the device asks for reduced motion (Android turns that on
    // with "Remove animations" and often Battery Saver): slides then just crossfade
    // without the zoom.
    const isRotating = !isHovered && !hasFocus;

    // Restart the countdown after every slide change, so a manual change
    // gets the full interval before the next automatic one.
    useEffect(() => {
        if (!isRotating) return undefined;

        const timer = window.setTimeout(
            () => setCurrent((current + 1) % heroPhotos.length),
            SLIDE_INTERVAL_MS
        );
        return () => window.clearTimeout(timer);
    }, [isRotating, current, heroPhotos.length]);

    const total = heroPhotos.length;
    const showPrevious = () => setCurrent((current - 1 + total) % total);
    const showNext = () => setCurrent((current + 1) % total);

    return (
        <Flex
            flexDirection="column"
            width="full"
            height={{ lg: "full" }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Photos from our workshop"
            // Pointer events let us ignore the fake "hover" a tap creates on touch screens.
            onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setIsHovered(true);
            }}
            onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setIsHovered(false);
            }}
            onFocus={(event) => {
                if (event.target.matches(":focus-visible")) setHasFocus(true);
            }}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
            }}
            onKeyDown={(event) => {
                if (event.key === "ArrowLeft") showPrevious();
                if (event.key === "ArrowRight") showNext();
            }}
        >
            {/* The photo: square-cut, running to the edge of the screen. */}
            <Box
                position="relative"
                flex={{ lg: 1 }}
                minHeight={{ lg: "480px" }}
                overflow="hidden"
                bg="bg.inverse"
                sx={{ aspectRatio: { base: "4 / 3", md: "16 / 10", lg: "auto" } }}
                style={{ touchAction: "pan-y" }}
                onTouchStart={(event) => {
                    touchStartX.current = event.touches[0].clientX;
                }}
                onTouchEnd={(event) => {
                    if (touchStartX.current === null) return;
                    const distance = event.changedTouches[0].clientX - touchStartX.current;
                    touchStartX.current = null;
                    if (distance > SWIPE_THRESHOLD_PX) showPrevious();
                    if (distance < -SWIPE_THRESHOLD_PX) showNext();
                }}
            >
                {heroPhotos.map((photo, index) => (
                    <Box
                        key={`${index}-${typeof photo.src === "string" ? photo.src : photo.src.src}`}
                        as={motion.div}
                        position="absolute"
                        inset={0}
                        initial={false}
                        animate={{
                            opacity: index === current ? 1 : 0,
                            scale: index === current || prefersReducedMotion ? 1 : 1.06,
                        }}
                        transition={{ duration: prefersReducedMotion ? 0.2 : 1.2, ease: "easeInOut" }}
                        aria-hidden={index !== current}
                    >
                        <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 992px) 100vw, 60vw"
                            style={{ objectFit: "cover" }}
                            placeholder={photo.blur === false ? "empty" : "blur"}
                            priority={index === 0}
                        />
                    </Box>
                ))}
            </Box>

            {/* Caption strip: what you're looking at, where you are, and the controls. */}
            <Flex
                alignItems="center"
                gap={3}
                paddingX={{ base: 5, lg: 6 }}
                paddingY={3}
                bg="bg.pine"
                borderTopWidth="1px"
                borderColor="border.strong"
            >
                <Text flex={1} fontSize="sm" color="text.body" noOfLines={2} minHeight="2.5em" display="flex" alignItems="center">
                    {heroPhotos[current].alt}
                </Text>
                <Text fontSize="sm" fontWeight="bold" color="text.secondary" whiteSpace="nowrap" sx={{ fontVariantNumeric: "tabular-nums" }}>
                    {current + 1} of {total}
                </Text>
                <Button type="button" aria-label="Previous photo" onClick={showPrevious} {...stepButtonProps}>
                    <CaretLeft size={20} weight="bold" aria-hidden />
                </Button>
                <Button type="button" aria-label="Next photo" onClick={showNext} {...stepButtonProps}>
                    <CaretRight size={20} weight="bold" aria-hidden />
                </Button>
            </Flex>
        </Flex>
    );
};

const Hero = ({ photos }) => {
    const content = useContent();
    const { home } = content;
    const biz = contactLinks(content);
    return (
        <Grid
            as="section"
            aria-labelledby="hero-title"
            bg="bg.pine"
            borderBottomWidth="1px"
            borderColor="border.strong"
            gridTemplateColumns={{ base: "1fr", lg: "minmax(0, 5fr) minmax(0, 7fr)" }}
            minHeight={{ lg: "min(82vh, 760px)" }}
        >
            <Flex
                order={{ base: 2, lg: 1 }}
                flexDirection="column"
                justifyContent="center"
                alignItems="start"
                gap={{ base: 5, lg: 7 }}
                paddingX={{ base: 5, md: 8, lg: 12 }}
                paddingY={{ base: 8, lg: 16 }}
            >
                <Text
                    as="h1"
                    id="hero-title"
                    fontSize={{ base: "2.5rem", md: "3.25rem", xl: "4.25rem" }}
                    lineHeight={1.02}
                    color="text.primary"
                    maxWidth="14ch"
                    sx={{ textWrap: "balance" }}
                >
                    {home.heroTitle}
                    {home.heroHighlight && <Box as="span" display="block">{home.heroHighlight}</Box>}
                </Text>

                <Text color="text.body" fontSize={{ base: "md", lg: "lg" }} lineHeight={1.6} maxWidth="38ch">
                    {home.heroText}
                </Text>

                <Flex gap={3} flexWrap="wrap">
                    <Button
                        type="button"
                        size="lg"
                        onClick={() => {
                            const element = document.getElementById("products");
                            element?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        Shop furniture
                    </Button>
                    <Button
                        as="a"
                        href={biz.messengerLink}
                        target="_blank"
                        rel="noreferrer"
                        size="lg"
                        variant="secondary"
                        fontSize="md"
                        leftIcon={<MessengerLogo size={20} weight="bold" aria-hidden />}
                    >
                        Message us
                    </Button>
                </Flex>

                <Flex as="address" fontStyle="normal" alignItems="center" gap={2} fontSize="sm" color="text.secondary">
                    <MapPin size={18} weight="bold" aria-hidden />
                    Workshop in {biz.address}
                </Flex>
            </Flex>

            <Box order={{ base: 1, lg: 2 }} minWidth={0}>
                <HeroSlideshow photos={photos} />
            </Box>
        </Grid>
    );
};

export default Hero;
