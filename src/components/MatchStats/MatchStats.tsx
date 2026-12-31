import React, { useState } from "react";
import { Button } from "@chakra-ui/react";
import { IClasses, IElos, ITeamOverviewData } from "../../api/types";
import MatchStatsTeamTable from "./MatchStatsTeamTable";

const MatchStats: React.FC<{
  data: ITeamOverviewData | null;
  displayHeader: boolean;
  elos: IElos;
  classes: IClasses;
  sparklineData?: Record<string, number[]> | null;
}> = ({ data, displayHeader, elos, classes, sparklineData }) => {
  const [showAllColumns, setShowAllColumns] = useState(false);

  return (
    <>
      {data && (
        <>
          <Button
            size="xs"
            variant="outline"
            onClick={() => setShowAllColumns((prev) => !prev)}
            m="5px"
          >
            {showAllColumns ? "Hide Extra Columns" : "Show All Columns"}
          </Button>
          <MatchStatsTeamTable teamName="Team 1" teamData={data.a} displayHeader={displayHeader} elos={elos} classes={classes} showAllColumns={showAllColumns} sparklineData={sparklineData}/>
          { data.b.length > 0 && <MatchStatsTeamTable teamName="Team 2" teamData={data.b} displayHeader={displayHeader} elos={elos} classes={classes} showAllColumns={showAllColumns} sparklineData={sparklineData}/> }
        </>
      )}
    </>
  );
};

export default MatchStats;
