import React from "react";
import { Box, Flex, Text, Image } from "@chakra-ui/react";
import { ITeamOverviewData, iMatchSummary } from "../../api/types";
import { MAP_SOURCES } from "../../constants";
import { RTCWColorText } from "../../components/RTCWColorText/RTCWColorText";
import { FaTrophy } from "react-icons/fa";

export type TeamOverviewProps = {
  data: ITeamOverviewData;
  matchSummary: iMatchSummary;
};

const truncateColored = (str: string, max: number): string => {
  let visible = 0;
  let i = 0;
  while (i < str.length && visible < max) {
    if (str[i] === "^" && i + 1 < str.length) {
      i += 2;
    } else {
      visible++;
      i++;
    }
  }
  return str.substring(0, i);
};

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

export const TeamOverview: React.FC<TeamOverviewProps> = ({
  data,
  matchSummary,
}) => {
  const matchResults = Object.entries(matchSummary.results);
  const uniqueMaps = [...new Set(matchResults.map(([, r]) => r.map.trim()))];
  const map1 = uniqueMaps[0] ?? "unknown";
  const map2 = uniqueMaps.length > 1 ? uniqueMaps[1] : map1;
  const mapImg1 = (MAP_SOURCES as Record<string, string>)[map1];
  const mapImg2 = (MAP_SOURCES as Record<string, string>)[map2];
  let scoreA = 0;
  let scoreB = 0;
  for (const matchId in matchSummary.results) {
    scoreA += ["TeamA", "Draw"].includes(matchSummary.results[matchId].winnerAB)
      ? 1
      : 0;
    scoreB += ["TeamB", "Draw"].includes(matchSummary.results[matchId].winnerAB)
      ? 1
      : 0;
  }

  return (
    <Box
      position="relative"
      overflow="hidden"
      borderRadius="lg"
      my={3}
      border="1px solid"
      borderColor="whiteAlpha.200"
    >
      {/* Split background: map1 left, map2 right, angled seam */}
      <Box position="absolute" top={0} left={0} w="100%" h="100%" overflow="hidden">
        {/* Left half */}
        <Box
          position="absolute"
          top="-5%" left="-5%"
          w="60%" h="110%"
          overflow="hidden"
          transform="skewX(-5deg)"
          transformOrigin="top left"
        >
          <Box
            w="200%" h="100%"
            transform="skewX(5deg)"
            transformOrigin="top left"
            backgroundImage={`url(${mapImg1})`}
            backgroundSize="cover"
            backgroundPosition="center"
          />
        </Box>
        {/* Right half */}
        <Box
          position="absolute"
          top="-5%" right="-5%"
          w="60%" h="110%"
          overflow="hidden"
          transform="skewX(-5deg)"
          transformOrigin="top right"
        >
          <Box
            w="200%" h="100%"
            ml="-100%"
            transform="skewX(5deg)"
            transformOrigin="top right"
            backgroundImage={`url(${mapImg2})`}
            backgroundSize="cover"
            backgroundPosition="center"
          />
        </Box>
      </Box>
      {/* Dark overlay */}
      <Box position="absolute" top={0} left={0} w="100%" h="100%" bg="blackAlpha.300" />

      <Box position="relative" zIndex={1} p={[2, 3]}>
        {/* Score */}
        <Box textAlign="center" mb={2}>
          <Text fontSize="sm" color="gray.300" textTransform="uppercase" letterSpacing="widest" fontWeight="semibold">
            Match Result
          </Text>
          <Flex align="baseline" justify="center" gap={3}>
            <Text
              fontSize={["5xl", "6xl"]}
              fontWeight="extrabold"
              lineHeight={1}
              color={scoreA >= scoreB ? "blue.300" : "whiteAlpha.400"}
              textShadow={scoreA >= scoreB ? "0 0 20px rgba(66,153,225,0.4)" : "none"}
            >
              {scoreA}
            </Text>
            <Text fontSize={["4xl", "5xl"]} color="gray.600" lineHeight={1}>
              :
            </Text>
            <Text
              fontSize={["5xl", "6xl"]}
              fontWeight="extrabold"
              lineHeight={1}
              color={scoreB >= scoreA ? "red.400" : "whiteAlpha.400"}
              textShadow={scoreB >= scoreA ? "0 0 20px rgba(197,48,48,0.5)" : "none"}
            >
              {scoreB}
            </Text>
          </Flex>
        </Box>

        {/* Body: Players | Match Results | Players */}
        <Flex gap={[2, 4]} justify="center">
          {/* Team A */}
          <Flex direction="column" bg="blackAlpha.600" borderRadius="md" borderLeft="3px solid" borderLeftColor="blue.400" w={["130px", "170px"]} flexShrink={0}>
            <Flex align="center" bg="blue.800" px={3} py={1} borderTopRadius="md" justify="center">
              <Text fontWeight="bold" color="blue.100" fontSize={["sm", "md"]} textTransform="uppercase" letterSpacing="wide">
                Team 1
              </Text>
            </Flex>
            <Flex direction="column" justify="center" px={3} py={1}>
              {data.a.map(({ alias_colored }, i) => (
                <Flex key={i} align="center" gap={2} py="2px">

                  <Text fontSize="sm" whiteSpace="nowrap" fontWeight="medium" overflow="hidden">
                    <RTCWColorText coloredString={truncateColored(alias_colored, 15)} />
                  </Text>
                </Flex>
              ))}
            </Flex>
          </Flex>

          {/* Match Results */}
          <Flex direction="column" justify="center" gap={1}>
            {matchResults.map(([matchId, result]) => {
              const mapImg = (MAP_SOURCES as Record<string, string>)[result.map.trim()];
              const teamAWon = result.winnerAB === "TeamA";
              const teamBWon = result.winnerAB === "TeamB";
              const isDraw = result.winnerAB === "Draw";
              const r1 = result.round1?.duration_nice ?? "??:??";
              const r2 = result.round2?.duration_nice ?? "??:??";

              return (
                <Flex
                  key={matchId}
                  align="center"
                  borderRadius="md"
                  h="38px"
                  minW={["200px", "300px"]}
                  bg="whiteAlpha.100"
                  px={3}
                >
                  <Box w="20px" flexShrink={0} textAlign="center">
                    {(teamAWon || isDraw) && (
                      <Box as={FaTrophy} color={isDraw ? "yellow.400" : "blue.400"} fontSize="14px" display="inline-block" />
                    )}
                  </Box>
                  <Text fontSize="sm" fontWeight="semibold" whiteSpace="nowrap" textAlign="center" w={["80px", "120px"]} flexShrink={0}>
                    {result.map}
                  </Text>
                  <Box w="20px" flexShrink={0} textAlign="center">
                    {(teamBWon || isDraw) && (
                      <Box as={FaTrophy} color={isDraw ? "yellow.400" : "red.400"} fontSize="14px" display="inline-block" />
                    )}
                  </Box>
                  <Flex flex={1} justify="flex-end" align="center" gap={1}>
                    <Text fontSize="sm" color="green.200" fontWeight="semibold" whiteSpace="nowrap">
                      {r1}
                    </Text>
                    <Text fontSize="sm" color="gray.400" whiteSpace="nowrap">/</Text>
                    <Text fontSize="sm" color="green.200" fontWeight="semibold" whiteSpace="nowrap">
                      {r2}
                    </Text>
                  </Flex>
                </Flex>
              );
            })}
          </Flex>

          {/* Team B */}
          <Flex direction="column" bg="blackAlpha.600" borderRadius="md" borderRight="3px solid" borderRightColor="red.600" w={["130px", "170px"]} flexShrink={0}>
            <Flex align="center" bg="red.900" px={3} py={1} borderTopRadius="md" justify="center">
              <Text fontWeight="bold" color="red.100" fontSize={["sm", "md"]} textTransform="uppercase" letterSpacing="wide">
                Team 2
              </Text>
            </Flex>
            <Flex direction="column" justify="center" align="flex-end" px={3} py={1}>
              {data.b.map(({ alias_colored }, i) => (
                <Flex key={i} align="center" gap={2} py="2px">
                  <Text fontSize="sm" whiteSpace="nowrap" fontWeight="medium" overflow="hidden">
                    <RTCWColorText coloredString={truncateColored(alias_colored, 15)} />
                  </Text>

                </Flex>
              ))}
            </Flex>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
};
